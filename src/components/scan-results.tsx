"use client";

import { useEffect, useState } from "react";
import type { CameraResult, CameraAnalysis } from "@/lib/turtle-api";

type ScanRecord = {
  id?: string;
  cameras: CameraResult[];
  scannedAt: string;
  receivedAt: string;
};

type ResultsResponse = {
  latest: ScanRecord | null;
  history: ScanRecord[];
};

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
            style={{ background: isDistressed ? "var(--distress)" : "var(--good)", color: "#fff" }}
          >
            {wellBeing}
          </span>
        )}
      </div>

      {hasError ? (
        <p className="text-sm" style={{ color: "var(--muted)" }}>{result.error}</p>
      ) : null}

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

      {!hasError && analysis.additional_notes ? (
        <p className="text-sm italic" style={{ color: "var(--muted)" }}>
          &ldquo;{analysis.additional_notes}&rdquo;
        </p>
      ) : null}

      {imgSrc ? (
        <img
          src={imgSrc}
          alt={`Camera ${result.camera_index} capture`}
          className="rounded-lg w-full object-cover"
          style={{ maxHeight: 240, border: "1px solid var(--border)" }}
        />
      ) : result.image_path ? (
        <p className="text-xs font-mono" style={{ color: "var(--border)" }}>{result.image_path}</p>
      ) : null}

      {result.alert_sent ? (
        <p className="text-xs font-medium" style={{ color: "var(--accent)" }}>📱 Twilio alert sent</p>
      ) : null}
    </div>
  );
}

function HistoryRow({ scan, index }: { scan: ScanRecord; index: number }) {
  const [open, setOpen] = useState(false);
  const receivedAt = new Date(scan.receivedAt);
  const anyDistress = scan.cameras.some(
    (c) => (c.analysis as Partial<CameraAnalysis>).turtle_well_being === "distressed"
  );

  return (
    <div
      className="rounded-lg border overflow-hidden"
      style={{ borderColor: "var(--border)" }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:opacity-80 transition-opacity"
        style={{ background: "var(--surface)" }}
      >
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium" style={{ color: "var(--muted)" }}>
            #{index + 1}
          </span>
          <span className="text-sm" style={{ color: "var(--foreground)" }}>
            {receivedAt.toLocaleString()}
          </span>
          {anyDistress ? (
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "var(--distress)", color: "#fff" }}>
              Distress
            </span>
          ) : null}
        </div>
        <span className="text-xs" style={{ color: "var(--muted)" }}>
          {open ? "▲ collapse" : "▼ expand"}
        </span>
      </button>

      {open ? (
        <div className="p-4" style={{ background: "var(--background)" }}>
          <div className="grid gap-4 sm:grid-cols-2">
            {scan.cameras.map((cam) => (
              <CameraCard key={cam.camera_index} result={cam} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function EmptyState() {
  return (
    <div
      className="rounded-xl border p-10 text-center"
      style={{ borderColor: "var(--border)", background: "var(--surface-raised)" }}
    >
      <p className="text-4xl mb-4">🐢</p>
      <p className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>
        No scan results yet
      </p>
      <p className="text-sm" style={{ color: "var(--muted)" }}>
        Results will appear here automatically after turtle-ai completes its first scheduled scan.
      </p>
    </div>
  );
}

export default function ScanResults() {
  const [data, setData] = useState<ResultsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/results")
      .then((r) => r.json())
      .then((json: ResultsResponse) => setData(json))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <p className="text-sm" style={{ color: "var(--muted)" }}>
        Loading latest results…
      </p>
    );
  }

  if (!data?.latest) {
    return <EmptyState />;
  }

  const { latest, history } = data;
  const scannedAt = new Date(latest.scannedAt);
  const receivedAt = new Date(latest.receivedAt);

  // History excludes the most recent entry (same as latest)
  const pastScans = history.slice(1);

  return (
    <div className="flex flex-col gap-8">
      {/* Latest scan */}
      <div className="flex flex-col gap-6">
        <div className="text-sm flex gap-4 flex-wrap" style={{ color: "var(--muted)" }}>
          <span>Scanned: {scannedAt.toLocaleString()}</span>
          <span>Received: {receivedAt.toLocaleString()}</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {latest.cameras.map((cam) => (
            <CameraCard key={cam.camera_index} result={cam} />
          ))}
        </div>
      </div>

      {/* Scan history */}
      {pastScans.length > 0 ? (
        <div className="flex flex-col gap-3">
          <h2
            className="text-xl font-semibold"
            style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}
          >
            Recent scans
          </h2>
          {pastScans.map((scan, i) => (
            <HistoryRow key={scan.id ?? i} scan={scan} index={i} />
          ))}
        </div>
      ) : null}

      {/* Hidden scan button — kept for future use */}
      <button className="hidden" aria-hidden="true">Scan Now</button>
    </div>
  );
}
