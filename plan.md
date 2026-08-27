# TurtleVision — Project Plan

## What this is

TurtleVision is the public-facing web application for [turtle-ai](https://github.com/lynnaloo/turtle-ai), the open-source AI monitoring system for wildlife rehabilitation. It serves two purposes:

1. **Marketing** — introduces turtle-ai to other rehab organizations and explains how to adopt it
2. **Live Monitor** — displays the latest scan results pushed from a running turtle-ai instance

A project of the [SERC Software Foundation](https://github.com/Southeastreptile).

---

## Architecture

TurtleVision is intentionally **decoupled** from turtle-ai. Rather than calling turtle-ai directly (which would require turtle-ai to be publicly accessible), turtle-ai **pushes** results to TurtleVision after each scan.

```
turtle-ai (local network)
  └── POST /api/ingest  ──→  TurtleVision (Firebase App Hosting)
                                  └── Firestore (scans/latest)
                                        └── /monitor page reads on load
```

This means:
- turtle-ai only needs outbound internet access (no port forwarding, no tunnel required for the monitor to work)
- The monitor page always shows the last known state, even when turtle-ai is offline
- A shared `INGEST_KEY` secret authenticates pushes from turtle-ai

### Image thumbnails (optional)

If you want captured images to appear alongside scan results, turtle-ai needs to be publicly reachable (e.g. via a Cloudflare Tunnel). Set `NEXT_PUBLIC_TURTLE_AI_URL` in Firebase App Hosting environment variables to enable this. Without it, the monitor works fine — it just won't show image previews.

---

## Current State

### Live

- `/` — Marketing homepage: what turtle-ai is, how it works, who it's for, SERC branding, CTAs
- `/monitor` — Loads latest scan results from Firestore on page visit; shows per-camera cards with distress indicators, notes, and optional image thumbnails
- `/contact` — Interest form for orgs wanting to adopt turtle-ai
- `POST /api/ingest` — Receives scan results from turtle-ai, stores in Firestore
- `GET /api/results` — Returns latest stored results to the monitor page

### Environment variables

| Variable | Where | Description |
|---|---|---|
| `INGEST_KEY` | Firebase Secret | Shared secret — must match `TURTLEVISION_INGEST_KEY` in turtle-ai |
| `NEXT_PUBLIC_TURTLE_AI_URL` | Firebase Env Var | Public turtle-ai URL for browser image loading (optional) |
| `FIREBASE_SERVICE_ACCOUNT` | Local `.env.local` only | Service account JSON for local development |

---

## Deployment

Hosted on **Firebase App Hosting** (project: `turtlevision`). Deployments trigger automatically on push to `main`.

### First-time setup

1. In [Firebase console](https://console.firebase.google.com/project/turtlevision) → **App Hosting**, connect the `Southeastreptile/turtlevision` GitHub repo
2. Add `INGEST_KEY` as a secret in Cloud Secret Manager (Firebase will prompt you)
3. Set `NEXT_PUBLIC_TURTLE_AI_URL` as a plain environment variable if you want image thumbnails
4. Enable **Firestore** in the Firebase console (Native mode)
5. In turtle-ai's `docker-compose.override.yml`, set:
   - `TURTLEVISION_WEBHOOK_URL=https://turtlevision.example.org/api/ingest`
   - `TURTLEVISION_INGEST_KEY=<same value as INGEST_KEY above>`

---

## Planned

### Scan history
Store each scan as a timestamped document in Firestore rather than overwriting `scans/latest`. The monitor page would show a timeline of recent scans — useful for spotting patterns or reviewing past alerts.

### Real-time updates
Use the Firebase client SDK on the monitor page to subscribe to Firestore changes. When turtle-ai pushes a new scan, the monitor updates automatically without a page refresh.

### On-demand scan trigger
Re-enable the hidden "Scan Now" button. Rather than waiting for a response, this would POST a lightweight trigger to turtle-ai (`POST /trigger`) and the result would arrive via the normal push ingest flow a few seconds later. Requires turtle-ai to be publicly reachable (or a Cloudflare Tunnel).

### Multi-org support
Allow multiple turtle-ai installations to push to the same TurtleVision instance under different org/facility IDs. Each org would see only their own cameras. Useful as SERC helps other organizations adopt the system.

### Alert history page
A dedicated page showing a log of distress events — timestamp, camera, indicators flagged, and whether a Twilio alert was sent.

### Contact form backend
Wire up the `/contact` form to actually send email. Options: Firebase Extensions (Trigger Email), Resend, or Formspree.
