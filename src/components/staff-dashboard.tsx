"use client";

import { useEffect, useState } from "react";
import { User } from "firebase/auth";
import type { CameraResult, CameraAnalysis } from "@/lib/scan-types";

type CameraHealth = {
  failedRecently: boolean;
  sustainedInactivity: boolean;
};

type ScanRecord = {
  id?: string;
  cameras: CameraResult[];
  scannedAt: string;
  receivedAt: string;
};

type StaffData = {
  latest: ScanRecord | null;
  history: ScanRecord[];
  cameraHealth: Record<string, CameraHealth>;
};

function WarningBadge({ label }: { label: string }) {
  return (
    <div
      className="text-xs font-medium px-3 py-2 rounded mb-2 leading-snug"
      style={{ background: "var(--accent)", color: "#fff" }}
    >
      ⚠ {label}
    </div>
  );
}

function DistressBadge({ label }: { label: string }) {
  return (
    <span
      className="inline-block text-xs font-medium px-2 py-0.5 rounded-full mr-1 mb-1"
      style={{ background: "var(--distress)", color: "#fff" }}
    >
      🚨 {label}
    </span>
  );
}

function StaffCameraCard({
  result,
  health,
}: {
  result: CameraResult;
  health?: CameraHealth;
}) {
  const analysis = result.analysis as Partial<CameraAnalysis> & { warnings?: string[] };
  const wellBeing = analysis.turtle_well_being ?? "unknown";
  const isDistressed = wellBeing === "distressed";
  const hasError = result.error !== null;

  const imgSrc = result.image_url ?? null;
  const [fullView, setFullView] = useState(false);

  useEffect(() => {
    if (!fullView) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullView(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullView]);

  const warnings: string[] = Array.isArray(analysis.warnings) ? analysis.warnings : [];
  const hasSustainedInactivity = health?.sustainedInactivity ?? false;
  const isCameraUnhealthy = health?.failedRecently ?? false;

  return (
    <div
      className="rounded border flex flex-col gap-0 overflow-hidden"
      style={{
        borderColor: isDistressed
          ? "var(--distress)"
          : isCameraUnhealthy
          ? "var(--accent)"
          : "var(--border)",
      }}
    >
      {/* Card header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{
          background: isDistressed ? "var(--distress)" : isCameraUnhealthy ? "var(--accent)" : "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <span
          className="font-semibold text-sm"
          style={{ color: isDistressed || isCameraUnhealthy ? "#fff" : "var(--foreground)", fontFamily: "var(--serif)" }}
        >
          Camera {result.camera_index}
        </span>
        <div className="flex items-center gap-2">
          {isCameraUnhealthy ? (
            <span className="text-xs font-bold uppercase tracking-wide" style={{ color: "#fff" }}>Offline</span>
          ) : (
            <span
              className="text-xs font-bold uppercase tracking-wide px-2 py-0.5 rounded-full"
              style={{
                background: isDistressed ? "rgba(0,0,0,0.25)" : "var(--good)",
                color: "#fff",
              }}
            >
              {wellBeing}
            </span>
          )}
        </div>
      </div>

      {/* Image */}
      {imgSrc ? (
        <div style={{ background: "#1a1714" }}>
          <button
            type="button"
            onClick={() => setFullView(true)}
            className="block w-full"
            style={{ cursor: "zoom-in" }}
            aria-label={`View full image from Camera ${result.camera_index}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgSrc}
              alt={`Camera ${result.camera_index}`}
              className="w-full object-cover"
              style={{ maxHeight: 220 }}
            />
          </button>
          {fullView && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Camera ${result.camera_index} full image`}
              onClick={() => setFullView(false)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              style={{ background: "rgba(0,0,0,0.85)", cursor: "zoom-out" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt={`Camera ${result.camera_index} full size`}
                className="max-w-full max-h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setFullView(false)}
                className="absolute top-4 right-4 text-sm font-semibold px-3 py-1 rounded"
                style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}
              >
                Close ✕
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          className="flex items-center justify-center text-xs py-8"
          style={{ background: "var(--surface-raised)", color: "var(--border)" }}
        >
          {hasError ? "Capture failed" : "No image URL configured"}
        </div>
      )}

      {/* Body */}
      <div className="px-4 py-4 flex flex-col gap-3" style={{ background: "var(--surface)" }}>
        {/* Distress indicators */}
        {!hasError ? (
          <div>
            {analysis.flipped ? <DistressBadge label="Flipped" /> : null}
            {analysis.plastron_visible ? <DistressBadge label="Plastron Visible" /> : null}
            {analysis.entrapment ? <DistressBadge label="Entrapment" /> : null}
            {analysis.unusual_inactivity ? <DistressBadge label="Unusual Inactivity" /> : null}
            {analysis.aggressive_interactions ? <DistressBadge label="Aggressive Interactions" /> : null}
            {analysis.eggs_present ? <DistressBadge label="Eggs Present" /> : null}
            {hasSustainedInactivity ? <WarningBadge label="Inactivity across 3+ scans" /> : null}
            {warnings.map((w, i) => (
              <WarningBadge key={i} label={w} />
            ))}
          </div>
        ) : (
          <p className="text-xs" style={{ color: "var(--distress)" }}>{result.error}</p>
        )}

        {/* Notes */}
        {analysis.additional_notes ? (
          <p className="text-xs leading-relaxed italic" style={{ color: "var(--muted)" }}>
            {analysis.additional_notes}
          </p>
        ) : null}

        {result.alert_sent ? (
          <p className="text-xs font-semibold" style={{ color: "var(--distress)" }}>
            📱 Twilio alert sent
          </p>
        ) : null}
      </div>
    </div>
  );
}

function HistorySummaryRow({
  scan,
  index,
  user,
}: {
  scan: ScanRecord;
  index: number;
  user: User;
}) {
  const [open, setOpen] = useState(false);
  // History summaries arrive without image URLs; fetch the signed version on first open.
  const [detail, setDetail] = useState<ScanRecord | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const receivedAt = new Date(scan.receivedAt);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next && !detail && !loadingDetail && scan.id) {
      setLoadingDetail(true);
      user
        .getIdToken()
        .then((idToken) =>
          fetch(`/api/staff?scanId=${encodeURIComponent(scan.id!)}`, {
            headers: { Authorization: `Bearer ${idToken}` },
          })
        )
        .then((r) => (r.ok ? r.json() : null))
        .then((json) => {
          if (json?.scan) setDetail(json.scan as ScanRecord);
        })
        .catch(() => {})
        .finally(() => setLoadingDetail(false));
    }
  };
  const shown = detail ?? scan;
  const anyDistress = scan.cameras.some(
    (c) => (c.analysis as Partial<CameraAnalysis>).turtle_well_being === "distressed"
  );
  const anyFailed = scan.cameras.some((c) => c.error);

  return (
    <div className="rounded border overflow-hidden" style={{ borderColor: "var(--border)" }}>
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:opacity-80 transition-opacity"
        style={{ background: "var(--surface)" }}
      >
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-xs" style={{ color: "var(--muted)" }}>#{index + 1}</span>
          <span className="text-sm" style={{ color: "var(--foreground)", fontFamily: "var(--serif)" }}>
            {receivedAt.toLocaleString()}
          </span>
          {anyDistress ? (
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "var(--distress)", color: "#fff" }}>
              Distress
            </span>
          ) : null}
          {anyFailed ? (
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--border)", color: "var(--muted)" }}>
              Capture errors
            </span>
          ) : null}
        </div>
        <span className="text-xs" style={{ color: "var(--muted)" }}>{open ? "▲" : "▼"}</span>
      </button>
      {open ? (
        <div className="p-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" style={{ background: "var(--background)" }}>
          {loadingDetail ? (
            <p className="text-xs" style={{ color: "var(--muted)" }}>Loading images…</p>
          ) : null}
          {shown.cameras.map((cam) => (
            <StaffCameraCard key={cam.camera_index} result={cam} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function StaffDashboard({
  user,
  onSignOut,
}: {
  user: User;
  onSignOut: () => void;
}) {
  const [data, setData] = useState<StaffData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    user.getIdToken().then((idToken) =>
      fetch("/api/staff", {
        headers: { Authorization: `Bearer ${idToken}` },
      })
        .then((r) => r.json())
        .then((json) => setData(json as StaffData))
        .catch(() => {})
        .finally(() => setLoading(false))
    );
  }, [user]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12">
        <p className="text-sm" style={{ color: "var(--muted)" }}>Loading…</p>
      </div>
    );
  }

  if (!data?.latest) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-12 text-center">
        <p className="text-4xl mb-4">🐢</p>
        <p className="font-semibold" style={{ color: "var(--foreground)" }}>No scan data yet</p>
      </div>
    );
  }

  const { latest, history, cameraHealth } = data;
  const scannedAt = new Date(latest.scannedAt);

  // history[0] is normally the latest scan itself, already shown above.
  const pastScans = history.length > 0 && history[0].scannedAt === latest.scannedAt ? history.slice(1) : history;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      {/* Header */}
      <div className="border-b pb-6 flex items-start justify-between gap-4" style={{ borderColor: "var(--border)" }}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-1" style={{ color: "var(--accent)" }}>
            SERC Staff Dashboard
          </p>
          <h1 className="text-3xl font-semibold" style={{ fontFamily: "var(--serif)", color: "var(--foreground)" }}>
            Enclosure Monitor
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
            Last scan: {scannedAt.toLocaleString()} · {user.email}
          </p>
        </div>
        <button
          onClick={onSignOut}
          className="text-xs px-3 py-1.5 rounded border hover:opacity-70 transition-opacity flex-shrink-0"
          style={{ borderColor: "var(--border)", color: "var(--muted)" }}
        >
          Sign out
        </button>
      </div>

      {/* Camera health overview */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>
          Camera Status
        </h2>
        <div className="flex flex-wrap gap-2">
          {latest.cameras.map((cam) => {
            const health = cameraHealth[cam.camera_index];
            const status = cam.error
              ? "failed"
              : health?.failedRecently
              ? "offline"
              : health?.sustainedInactivity
              ? "inactivity"
              : (cam.analysis as Partial<CameraAnalysis>).turtle_well_being === "distressed"
              ? "distressed"
              : "ok";
            const colors: Record<string, { bg: string; color: string }> = {
              ok: { bg: "var(--good)", color: "#fff" },
              distressed: { bg: "var(--distress)", color: "#fff" },
              inactivity: { bg: "var(--accent)", color: "#fff" },
              offline: { bg: "var(--accent)", color: "#fff" },
              failed: { bg: "var(--border)", color: "var(--muted)" },
            };
            const c = colors[status] ?? colors.ok;
            return (
              <span
                key={cam.camera_index}
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{ background: c.bg, color: c.color }}
              >
                Cam {cam.camera_index} · {status}
              </span>
            );
          })}
        </div>
      </div>

      {/* Latest scan — camera cards */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>
          Latest Scan
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latest.cameras.map((cam) => (
            <StaffCameraCard
              key={cam.camera_index}
              result={cam}
              health={cameraHealth[cam.camera_index]}
            />
          ))}
        </div>
      </div>

      {/* Scan history */}
      {pastScans.length > 0 ? (
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>
            Past 24 Hours · {pastScans.length} {pastScans.length === 1 ? "scan" : "scans"}
          </h2>
          <div className="flex flex-col gap-2">
            {pastScans.map((scan, i) => (
              <HistorySummaryRow key={scan.id ?? i} scan={scan} index={i} user={user} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
