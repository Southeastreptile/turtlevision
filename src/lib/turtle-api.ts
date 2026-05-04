export type CameraAnalysis = {
  turtle_well_being: "good" | "distressed" | string;
  carapace_up: boolean;
  plastron_visible: boolean;
  entrapment: boolean;
  unusual_inactivity: boolean;
  aggressive_interactions: boolean;
  eggs_present: boolean;
  additional_notes: string;
};

export type CameraResult = {
  camera_index: number;
  camera_url: string;
  image_path: string | null;
  analysis: CameraAnalysis | Record<string, never>;
  alert_sent: boolean;
  error: string | null;
};

export type ScanResponse = {
  cameras: CameraResult[];
};

export type ScanResult =
  | { ok: true; data: ScanResponse; scannedAt: string }
  | { ok: false; offline: boolean; error: string };

export async function triggerScan(): Promise<ScanResult> {
  const baseUrl = process.env.TURTLE_AI_URL ?? "http://localhost:5050";
  const apiKey = process.env.TURTLE_AI_API_KEY;

  try {
    const res = await fetch(`${baseUrl}/scan`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { "X-API-Key": apiKey } : {}),
      },
      // Short timeout — if turtle-ai is offline we want to fail fast
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      return { ok: false, offline: false, error: `turtle-ai returned ${res.status}: ${body}` };
    }

    const data: ScanResponse = await res.json();
    return { ok: true, data, scannedAt: new Date().toISOString() };
  } catch (err) {
    const isOffline =
      err instanceof TypeError ||
      (err instanceof DOMException && err.name === "TimeoutError") ||
      (err instanceof DOMException && err.name === "AbortError");

    return {
      ok: false,
      offline: isOffline,
      error: isOffline
        ? "turtle-ai is not reachable. Make sure the service is running and TURTLE_AI_URL is configured correctly."
        : String(err),
    };
  }
}

/** Return the image URL if turtle-ai is configured to serve images, otherwise null */
export function imageUrl(imagePath: string | null): string | null {
  if (!imagePath) return null;
  const baseUrl = process.env.NEXT_PUBLIC_TURTLE_AI_URL ?? "";
  if (!baseUrl) return null;
  const filename = imagePath.split("/").pop();
  return filename ? `${baseUrl}/images/${filename}` : null;
}
