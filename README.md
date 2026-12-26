# 🐢 TurtleVision

Marketing site and live monitor dashboard for [turtle-ai](https://github.com/lynnaloo/turtle-ai) — the open-source AI monitoring system for wildlife rehabilitation centers.

A project of [Southeastern Reptile Conservation (SERC)](https://www.southeastreptile.org) — a 501(c)(3) nonprofit in Hampton Roads, Virginia. Source on [GitHub](https://github.com/Southeastreptile).

---

## Pages

| Route | Description |
|---|---|
| `/` | Marketing homepage — what turtle-ai is and how to adopt it |
| `/staff` | Staff-only live monitor (SERC Google accounts). `/monitor` redirects here. |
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
| `INGEST_KEY` | Shared secret turtle-ai sends with each push (32+ characters; must match `TURTLEVISION_INGEST_KEY` in turtle-ai) |
| `FIREBASE_SERVICE_ACCOUNT` | Service account JSON for Firestore, Storage and token checks (local development) |
| `NEXT_PUBLIC_FIREBASE_*` | Firebase web config for staff sign-in (public values) |
| `STAFF_EMAIL_DOMAIN` / `NEXT_PUBLIC_STAFF_EMAIL_DOMAIN` | Email domain allowed into `/staff` |

### When turtle-ai is offline

The staff monitor shows the last scan it received. turtle-ai pushes results out, so it never needs to be reachable from the internet.

---

## Deployment

TurtleVision is a standard Next.js app and runs on any platform that supports the Next.js server runtime.

1. Build with `npm run build` and run with `npm start`, or connect the repo to your platform's Next.js integration.
2. Store `INGEST_KEY` and any service account credentials in the platform's secret manager, never in the repo.
3. Set the public Firebase web config and staff email domain as environment variables.
4. In turtle-ai, set `TURTLEVISION_WEBHOOK_URL` to `<your deployment>/api/ingest` and `TURTLEVISION_INGEST_KEY` to the same value as `INGEST_KEY`.

---

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Firebase Authentication, Firestore and Cloud Storage

## Related

- [turtle-ai](https://github.com/lynnaloo/turtle-ai) — the backend monitoring service this dashboard connects to
- [Southeastern Reptile Conservation](https://www.southeastreptile.org) — the nonprofit behind this project

---

## Security

See [SECURITY.md](SECURITY.md). Agents: add `@SECURITY.md` to your local CLAUDE.md / AGENTS.md.
