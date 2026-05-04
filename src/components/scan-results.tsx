"use client";

import { useState } from "react";
import type { ScanResult, CameraResult, CameraAnalysis } from "@/lib/turtle-api";

function IndicatorBadge({ active, label }: { active: boolean; label: string }) {
  return active ? (
    <span
      className="inline-block text-xs font-medium px-2 py-0.5 rounded-full mr-1 mb-1"
      style={{ background: "var(--distress)", color: "#fff" }}
    >
      {label}
    </span>
  ) : null;
}

function CameraCard({ result }: { result: CameraResult }) {
  const analysis = result.analysis as Partial<CameraAnalysis>;
  const wellBeing = analysis.turtle_well_being ?? "unknown";
  const isDistressed = wellBeing === "distressed";
  const hasError = result.error !== null;

  const imageFilename = result.image_path ? result.image_path.split("/").pop() : null;
  const publicBase = process.env.NEXT_PUBLIC_TURTLE_AI_URL ?? "";
  const imgSrc = imageFilename && publicBase ? `${publicBase}/images/${imageFilename}` : null;

  const hasNamedIndicators =
    analysis.carapace_up ??
    analysis.entrapment ??
    analysis.unusual_inactivity ??
    analysis.aggressive_interactions;

  return (
    <div
      className="rounded-xl border p-5 flex flex-col gap-4"
      style={{
        background: "var(--surface-raised)",
        borderColor: isDistressed ? "var(--distress)" : hasError ? "var(--border)" : "var(--primary)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="font-semibold text-sm" style={{ color: "var(--muted)" }}>
          Camera {result.camera_index}
        </span>
        {hasError ? (
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--border)", color: "var(--muted)" }}>
            Capture failed
          </span>
        ) : (
          <span
            className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide"
            style={{
              background: isDistressed ? "var(--distress)" : "var(--good)",
              color: "#fff",
            }}
          >
            {wellBeing}
          </span>
        )}
      </div>

      {/* Error message */}
      {hasError ? (
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          {result.error}
        </p>
      ) : null}

      {/* Distress indicators */}
      {!hasError ? (
        <div>
          <IndicatorBadge active={!!analysis.carapace_up} label="Carapace Up" />
          <IndicatorBadge active={!!analysis.plastron_visible} label="Plastron Visible" />
          <IndicatorBadge active={!!analysis.entrapment} label="Entrapment" />
          <IndicatorBadge active={!!analysis.unusual_inactivity} label="Unusual Inactivity" />
          <IndicatorBadge active={!!analysis.aggressive_interactions} label="Aggressive Interactions" />
          <IndicatorBadge active={!!analysis.eggs_present} label="Eggs Present" />
          {isDistressed && !hasNamedIndicators ? (
            <span className="text-xs" style={{ color: "var(--muted)" }}>
              Distress detected — see notes below
            </span>
          ) : null}
        </div>
      ) : null}

      {/* Notes */}
      {!hasError && analysis.additional_notes ? (
        <p className="text-sm italic" style={{ color: "var(--muted)" }}>
          &ldquo;{analysis.additional_notes}&rdquo;
        </p>
      ) : null}

      {/* Captured image */}
      {imgSrc ? (
        <img
          src={imgSrc}
          alt={`Camera ${result.camera_index} capture`}
          className="rounded-lg w-full object-cover"
          style={{ maxHeight: 240, border: "1px solid var(--border)" }}
        />
      ) : result.image_path ? (
        <p className="text-xs font-mono" style={{ color: "var(--border)" }}>
          {result.image_path}
        </p>
      ) : null}

      {/* Alert sent */}
      {result.alert_sent ? (
        <p className="text-xs font-medium" style={{ color: "var(--accent)" }}>
          📱 Twilio alert sent
        </p>
      ) : null}
    </div>
  );
}

function OfflineBanner({ error }: { error: string }) {
  return (
    <div
      className="rounded-xl border p-6 flex gap-4 items-start"
      style={{ borderColor: "var(--border)", background: "var(--surface-raised)" }}
    >
      <span className="text-3xl">🐢</span>
      <div>
        <p className="font-semibold mb-1" style={{ color: "var(--accent)" }}>
          turtle-ai is currently offline
        </p>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          {error}
        </p>
      </div>
    </div>
  );
}

function ErrorBanner({ error }: { error: string }) {
  return (
    <div
      className="rounded-xl border p-6"
      style={{ borderColor: "var(--distress)", background: "var(--surface-raised)" }}
    >
      <p className="font-semibold mb-1" style={{ color: "var(--distress-light)" }}>
        Something went wrong
      </p>
      <p className="text-sm" style={{ color: "var(--muted)" }}>
        {error}
      </p>
    </div>
  );
}

export default function ScanResults() {
  const [result, setResult] = useState<ScanResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleScan() {
    setLoading(true);
    try {
      const res = await fetch("/api/scan", { method: "POST" });
      const data = await res.json() as ScanResult;
      setResult(data);
    } catch {
      setResult({ ok: false, offline: true, error: "Could not reach the TurtleVision server." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Scan button */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleScan}
          disabled={loading}
          className="px-6 py-3 rounded-lg font-semibold text-sm transition-opacity disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
          style={{ background: "var(--primary)", color: "#fff" }}
        >
          {loading ? "Scanning…" : "🔍 Scan Now"}
        </button>
        {result !== null && result.ok ? (
          <span className="text-sm" style={{ color: "var(--muted)" }}>
            Last scanned {new Date(result.scannedAt).toLocaleTimeString()}
          </span>
        ) : null}
      </div>

      {/* Error / offline state */}
      {result !== null && !result.ok ? (
        result.offline ? (
          <OfflineBanner error={result.error} />
        ) : (
          <ErrorBanner error={result.error} />
        )
      ) : null}

      {/* Camera results */}
      {result !== null && result.ok ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {result.data.cameras.map((cam) => (
            <CameraCard key={cam.camera_index} result={cam} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
