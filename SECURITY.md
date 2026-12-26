# Security rules for TurtleVision

Read before editing. This repo is **public**: anyone, including other people's AI agents, can read every file and every past commit.

## Never commit infrastructure identifiers
- No live URLs for turtle-ai, Cloudflare Tunnels, App Hosting backends (`*.hosted.app`), Cloud Run (`*.run.app`) or webhooks.
- No GCP project numbers, service account emails, bucket names other than the derived default, or Firestore document IDs.
- No secrets: `INGEST_KEY`, service account JSON, `.env*` contents.
- Exception: the Firebase **web** config in `apphosting.yaml` (`NEXT_PUBLIC_FIREBASE_*`) is public by design. Keep that API key restricted to TurtleVision's domains in Google Cloud Console.

Before every commit:
```bash
git diff --cached | grep -nE 'run\.app|hosted\.app|trycloudflare|cfargotunnel|[0-9]{12}|iam\.gserviceaccount|BEGIN PRIVATE KEY|rtsp://[^u]' && echo "STOP: infra identifier in diff"
```

## README stays provider-agnostic
README.md never says where TurtleVision is hosted (no hosting providers, project names, hostnames or deploy targets). Deployment instructions stay general.

## Access control
Hiding a URL is not access control. Every non-marketing route enforces auth on the server.

- Public: `/`, `/contact` only.
- `/staff` and `/api/staff`: verified Firebase ID token, `email_verified`, `@southeastreptile.org` (`src/lib/staff-auth.ts`). `/monitor` redirects to `/staff`.
- `/api/ingest`: `X-Ingest-Key`, constant-time compare, **fails closed** if `INGEST_KEY` is unset or under 32 characters.
- New API routes are authenticated by default; a public route needs a comment explaining why.
- Camera images are private Cloud Storage objects. Staff get signed URLs that expire in 1 hour. Never `public: true`.
- Never store or return `camera_url`, `image_path`, or anything else that reveals RTSP credentials or LAN addresses. Run every camera entry through `stripSensitive` (`src/lib/sanitize.ts`).

## Deploys
A push to `main` deploys to production. Do not push to `main`; work on a branch and open a PR.
