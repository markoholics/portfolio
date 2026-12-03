# Dashboard phase 2: a real client portal (not built)

`/dashboard-demo` (this task) is a public, static, fictional-data demo of
what a client's real scoreboard looks like. This document describes a
possible data model and architecture for a real, per-client portal. It
is a design sketch only -- nothing in this document is built or
scheduled by this branch.

## Goals

- One authenticated view per client, showing their real pipeline,
  message approvals and call quality, replacing the manual
  reporting cadence.
- Apollo (already a partner in the existing Partner Stack) as the system
  of record for deals and contacts, since outbound and deal tracking
  already runs through it.
- Make or direct webhooks as the integration layer moving events between
  Apollo, the outbound tooling and this portal, consistent with Make
  already being a listed partner integration.

## Possible data model

```
accounts
  id, client_name, apollo_account_id, created_at, status

signals
  id, account_id, source (funding | hiring | github | reddit | other),
  detail, detected_at, used_in_message_id (nullable)

messages
  id, account_id, contact_name, contact_title, channel (email | linkedin),
  body, status (drafted | approved | sent | replied), drafted_at,
  approved_by, approved_at, sent_at

meetings
  id, account_id, contact_name, scheduled_at, held_at (nullable),
  show_up (yes | no_show), buyer_intent (high | medium | low | none),
  transcript_note

deals
  id, account_id, apollo_deal_id, stage, value, proposal_sent_at,
  closed_at (nullable), stalled_since (nullable)

calls
  id, meeting_id, recording_url, transcript_url, coaching_note
```

`apollo_deal_id` and `apollo_account_id` make Apollo the source of truth
for deal stage and value; this schema mirrors and extends it with the
signal/message/call detail Apollo doesn't track natively.

## Event flow (sketch)

1. A signal is detected (funding, hiring, GitHub activity, etc.) by the
   existing outbound tooling and written to `signals`.
2. A drafted message referencing that signal is written to `messages`
   with `status = drafted`.
3. A human approves it in the portal (or in an internal tool); the
   portal calls a Make webhook, which triggers the actual send through
   the outbound platform and updates `status = sent`.
4. Replies and meeting bookings come back through a webhook from the
   outbound platform / Apollo, updating `messages` and `meetings`.
5. Call recordings and transcripts are attached post-call (webhook from
   the calling/recording tool) and summarised into `calls.coaching_note`.
6. Deal stage changes in Apollo push to this portal via webhook, keeping
   `deals.stage` in sync without this portal ever needing write access
   back to Apollo for anything but the initial link.

## What a real portal would add beyond this demo

- Per-client authentication (magic link or password), not a public page.
- Real-time updates (polling or websockets) instead of static data.
- Audit trail: who approved which message, when.
- Export (CSV/PDF) of the weekly scoreboard for board decks.
- Role-based access if a client has more than one person using it.

## Explicitly out of scope for this document

No implementation, no chosen hosting, no finalised schema, no API
contracts. This is a starting sketch for a future task, not a spec to
build against yet.
