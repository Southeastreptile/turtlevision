// Fields that must never be stored or returned: camera RTSP URLs carry
// usernames, passwords and LAN addresses; local paths reveal host layout.
const STRIP_FIELDS = ["camera_url", "image_path", "image_data", "image_filename"] as const;

export function stripSensitive<T extends Record<string, unknown>>(cam: T): T {
  const out: Record<string, unknown> = { ...cam };
  for (const f of STRIP_FIELDS) delete out[f];
  return out as T;
}
