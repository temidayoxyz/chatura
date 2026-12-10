# Chatura

A free, open-source customer engagement suite — a Chatwoot-style unified inbox
for website chat, email, WhatsApp, Telegram and more — rebuilt **serverless-first**
so a non-server person can deploy it free on Vercel, Netlify, or Cloudflare.

There is no billing layer: the application is free for anyone to run. Costs, if
any, are only the deployer's own external providers once free quotas are exceeded.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000  (inbox)
                   # http://localhost:3000/contacts
                   # http://localhost:3000/widget  (customer chat widget demo)
npm run build
```

## Stack

| Layer | Implementation |
|---|---|
| App / hosting | Next.js + React + TypeScript on any free serverless host (Vercel Hobby, Netlify Free, or Cloudflare Workers/Pages Free — thin adapters only) |
| Auth | Better Auth (tables in Postgres via Drizzle adapter) |
| Database | PostgreSQL via `DATABASE_URL` + Drizzle ORM; pgvector for AI embeddings, Postgres FTS for search |
| Object storage | Any **S3-compatible** bucket the deployer chooses (AWS SDK v3 + presigned URLs; `STORAGE_*` env vars) |
| Email | Resend — outbound (auth, notifications, replies) and inbound (email → conversations) |
| Background work | External HTTP job delivery with retries/delays/schedules, signed callbacks |
| Realtime | Polling built in (visibility-aware backoff); optional realtime vendor plugin |
| Channels | Website widget + SDK, Email, Telegram (Bot API), WhatsApp (Cloud API); Facebook/Instagram/X/LINE/SMS/API-channel adapters in later phases |

## Status — Phase 1: UI shell (demo data)

- Four-pane inbox: sidebar (workspace, teams, inboxes, labels), conversation
  list (Mine/Unassigned/All, search), thread (Reply/Private Note composer,
  canned-responses `/` menu, AI Assist draft button, Resolve), right detail
  panel (contact card, assignee/team/priority/labels, macros, attributes,
  previous conversations)
- Contacts: searchable list, edit modal (details + socials), light/dark themes
- Widget demo at `/widget`

Demo data lives in `lib/data.ts` with entity shapes mirroring the planned
Postgres tables; messages/edits are kept in browser state for now.

## Roadmap

1. **Data/auth:** Better Auth + Drizzle/Postgres schema, migrations, setup wizard (no-DB demo mode stays)
2. **Channels:** widget SDK + signed visitor identity, Resend inbound email,
   conversation continuity by email, Telegram and WhatsApp webhook adapters
3. **Jobs:** outbound webhooks, auto-assignment, delayed follow-ups/CSAT
4. **Later channels/integrations:** Facebook, Instagram, X, LINE, SMS, API
   channel, Slack; macros automation; optional AI (provider-agnostic, off by default)
