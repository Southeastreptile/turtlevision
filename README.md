# 🐢 TurtleVision

Marketing site and live monitor dashboard for [turtle-ai](https://github.com/lynnaloo/turtle-ai) — the open-source AI monitoring system for wildlife rehabilitation centers.

A project of [Southeastern Reptile Conservation (SERC)](https://www.southeastreptile.org) — a 501(c)(3) nonprofit in Hampton Roads, Virginia. Source on [GitHub](https://github.com/Southeastreptile).

---

## Pages

| Route | Description |
|---|---|
| `/` | Marketing homepage — what turtle-ai is and how to adopt it |
| `/monitor` | Live monitor — shows the latest scan results pushed from turtle-ai |
| `/contact` | Get in touch with the SERC team |

---

## Local development

```bash
npm install
cp .env.local.example .env.local
# Edit .env.local with your ingest key and Firebase settings
npm run dev
```

### Environment variables

See `.env.local.example` for all options:

| Variable | Description |
|---|---|
| `INGEST_KEY` | Shared secret that turtle-ai sends with each push — must match `TURTLEVISION_INGEST_KEY` in turtle-ai |
| `FIREBASE_SERVICE_ACCOUNT` | Service account JSON (local development only) |

turtle-ai pushes results to TurtleVision's `/api/ingest` endpoint after every scan. TurtleVision never calls turtle-ai, so turtle-ai needs outbound internet access only.

### When turtle-ai is offline

The `/monitor` page shows the last results turtle-ai pushed, so it keeps working even if turtle-ai is offline.

---

## Hosting (Firebase App Hosting)

TurtleVision is deployed via [Firebase App Hosting](https://firebase.google.com/docs/app-hosting) on the `turtlevision` Firebase project.

### First-time setup

1. In the [Firebase console](https://console.firebase.google.com/project/turtlevision), go to **App Hosting** and connect this GitHub repo.
2. Add secrets in **Cloud Secret Manager** (Firebase console will prompt you):
   - `INGEST_KEY` — the shared secret turtle-ai uses when pushing scan results

Deployments trigger automatically on push to `main`.

---

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Firebase App Hosting

## Related

- [turtle-ai](https://github.com/lynnaloo/turtle-ai) — the backend monitoring service this dashboard connects to
- [Southeastern Reptile Conservation](https://www.southeastreptile.org) — the nonprofit behind this project
