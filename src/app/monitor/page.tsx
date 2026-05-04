import ScanResults from "@/components/scan-results";

export default function MonitorPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
          Live Monitor
        </h1>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Trigger an on-demand scan across all configured cameras. turtle-ai captures a frame from
          each RTSP feed, analyzes it locally, and returns the results below.
        </p>
      </div>

      <ScanResults />
    </div>
  );
}
