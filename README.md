# 🐢 TurtleVision

Marketing site and live monitor dashboard for [turtle-ai](https://github.com/lynnaloo/turtle-ai) — the open-source AI monitoring system for wildlife rehabilitation centers.

A project of the [SERC Software Foundation](https://github.com/Southeastreptile).

---

## Pages

| Route | Description |
|---|---|
| `/` | Marketing homepage — what turtle-ai is and how to adopt it |
| `/monitor` | Live monitor — trigger an on-demand scan and view per-camera results |
| `/contact` | Get in touch with the SERC team |

---

## Setup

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
| `TURTLE_AI_URL` | URL of the turtle-ai scheduler (e.g. `http://localhost:5050`) |
| `TURTLE_AI_API_KEY` | Optional API key (matches `API_KEY` in turtle-ai's docker-compose.override.yml) |
| `NEXT_PUBLIC_TURTLE_AI_URL` | Public URL used by the browser to load captured images |

### When turtle-ai is offline

The `/monitor` page handles unavailability gracefully — if turtle-ai can't be reached, a friendly message is shown rather than an error.

---

## Stack

- [Next.js](https://nextjs.org/) 15 (App Router)
- TypeScript
- Tailwind CSS v4

## Related

- [turtle-ai](https://github.com/lynnaloo/turtle-ai) — the backend monitoring service this dashboard connects to
