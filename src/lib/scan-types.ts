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
  camera_url: string;
  image_path: string | null;
  analysis: CameraAnalysis | Record<string, never>;
  alert_sent: boolean;
  error: string | null;
};

export type ScanResponse = {
  cameras: CameraResult[];
};
