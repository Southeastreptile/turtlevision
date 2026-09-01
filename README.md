# 🐢 TurtleVision

Marketing site and live monitor dashboard for [turtle-ai](https://github.com/lynnaloo/turtle-ai) — the open-source AI monitoring system for wildlife rehabilitation centers.

A project of [Southeastern Reptile Conservation (SERC)](https://www.southeastreptile.org) — a 501(c)(3) nonprofit in Hampton Roads, Virginia. Source on [GitHub](https://github.com/Southeastreptile).

---

## Pages

| Route | Description |
|---|---|
| `/` | Marketing homepage — what turtle-ai is and how to adopt it |
| `/monitor` | Live monitor — trigger an on-demand scan and view per-camera results |
| `/contact` | Get in touch with the SERC team |

---

## Local development

```bash
npm install
cp .env.local.example .env.local
# Edit .env.local with your turtle-ai URL
npm run dev
```

### Environment variables

See `.env.local.example` for all options:

| Variable | Description |
|---|---|
| `TURTLE_AI_URL` | URL of the turtle-ai scheduler — server-side only (e.g. `http://localhost:5050` or a Cloudflare Tunnel URL) |
| `TURTLE_AI_API_KEY` | Optional API key (matches `API_KEY` in turtle-ai's docker-compose.override.yml) |
| `NEXT_PUBLIC_TURTLE_AI_URL` | Public URL used by the browser to load captured images |

### When turtle-ai is offline

The `/monitor` page handles unavailability gracefully — if turtle-ai can't be reached, a friendly message is shown rather than an error.

---

## Hosting (Firebase App Hosting)

TurtleVision is deployed via [Firebase App Hosting](https://firebase.google.com/docs/app-hosting) on the `turtlevision` Firebase project.

### First-time setup

1. In the [Firebase console](https://console.firebase.google.com/project/turtlevision), go to **App Hosting** and connect this GitHub repo.
2. Add secrets in **Cloud Secret Manager** (Firebase console will prompt you):
   - `TURTLE_AI_URL` — your public-facing turtle-ai URL (e.g. a Cloudflare Tunnel URL)
   - `TURTLE_AI_API_KEY` — optional, only if `API_KEY` is set in turtle-ai
3. Set `NEXT_PUBLIC_TURTLE_AI_URL` as a plain environment variable in the App Hosting settings (same value as `TURTLE_AI_URL` if the URL is public-safe).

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
