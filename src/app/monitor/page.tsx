import Link from "next/link";
import ScanResults from "@/components/scan-results";

export default function MonitorPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-8">
        <p
          className="text-xs font-semibold uppercase tracking-[0.2em] mb-2"
          style={{ color: "var(--accent)" }}
        >
          Southeastern Reptile Conservation
        </p>
        <h1
          className="text-4xl font-semibold mb-3"
          style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
        >
          Live Monitor
        </h1>
        <p className="text-sm max-w-2xl leading-relaxed" style={{ color: "var(--muted)" }}>
          This page shows the latest results from turtle-ai, SERC&apos;s open-source AI monitoring
          system. A local AI model analyzes frames from RTSP cameras in our rehabilitation
          enclosures and flags signs of distress. Results are pushed here automatically after each
          scan. You&apos;re seeing the last known state of the enclosures.
        </p>
      </div>

      <ScanResults />

      <div className="mt-12 pt-6 border-t" style={{ borderColor: "var(--border)" }}>
        <Link
          href="/staff"
          className="text-xs hover:opacity-70 transition-opacity"
          style={{ color: "var(--border)" }}
        >
          Staff access →
        </Link>
      </div>
    </div>
  );
}
