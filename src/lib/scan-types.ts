export type CameraAnalysis = {
  turtle_well_being: "good" | "distressed" | string;
  flipped: boolean;
  plastron_visible: boolean;
  entrapment: boolean;
  unusual_inactivity: boolean;
  aggressive_interactions: boolean;
  eggs_present: boolean;
  additional_notes: string;
};

export type CameraResult = {
  camera_index: number;
  // Never present: camera_url and image_path are stripped on ingest (see sanitize.ts).
  image_url?: string;
  // Set on 24-hour history summaries, which omit image_url until the scan is opened.
  has_image?: boolean;
  analysis: CameraAnalysis | Record<string, never>;
  alert_sent: boolean;
  error: string | null;
};

export type ScanResponse = {
  cameras: CameraResult[];
};
