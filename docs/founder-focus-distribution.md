# Founder Focus: distribution process and compliance checklist

This document describes the intended process for distributing a Founder
Focus Live interview by email. No email sending is built or run by this
branch -- `/founder-focus`, the application form and the interview
template only collect applications and publish the written/video
interview on the site. Sending the newsletter/interview email is a manual
process the site owner runs from their own email tool, per the brief.

## 1. Selecting the list

- The list is the opted-in Markoholics / Previously in GTM contact list:
  people who explicitly agreed to receive email from Markoholics. This
  includes contacts who ticked the separate, optional "I would also like
  to receive emails from Markoholics" checkbox on the Founder Focus
  application form (`src/components/founder-focus/ApplyForm.tsx`) -- that
  checkbox is deliberately independent of the publication-consent
  checkbox, so applying for Founder Focus never auto-subscribes anyone.
- No scraped or bought lists, ever. A contact who has not explicitly
  opted in to Markoholics email does not receive the interview email,
  even if they are a Founder Focus interviewee.
- The list size shown in site copy comes only from
  `NEXT_PUBLIC_FOUNDER_FOCUS_REACH`. Until that is set, the site renders
  the literal placeholder `[LIST SIZE]` rather than inventing a number.

## 2. Sending

- Each Founder Focus Live interview is sent as its own email to the
  opted-in list, from the sender identity the owner's email tool is
  configured with (a clear, recognisable "from" name -- never
  disguised as a personal note from the founder being featured).
- The email discloses that this is a paid, sponsored feature. It is
  never presented as independent journalism or as unsponsored editorial
  coverage.
- The email links to the live `/founder-focus/<slug>` page rather than
  duplicating the full video/transcript inline.
- Every send carries:
  - a working, one-click unsubscribe link (handled by the owner's email
    tool, e.g. its native unsubscribe footer);
  - the registered business address (the same one in
    `organizationJsonLd()` in `src/lib/seo.ts`: D NO 22, 4th Floor
    Vijaya, Bank Colony 6 Cross Road, Banaswadi, Bangalore North,
    Bengaluru, Karnataka, 560043, IN);
  - a clear, non-deceptive sender name and subject line.

## 3. Tracking

- Track opens/clicks only through the email tool's own built-in
  analytics (no separate tracking pixel is added by this codebase).
- Record, outside this codebase, which Founder Focus Live interviews
  have been sent and when, so the same interview is never sent twice to
  the same list.

## 4. Unsubscribes

- Process unsubscribe requests immediately through the email tool, not
  manually.
- A contact who unsubscribes from the general Previously in GTM list is
  not re-added by a later Founder Focus send.
- Keep an honour list of anyone who has separately asked not to be
  contacted (e.g. by replying to a previous email), even if they are
  technically still subscribed, and exclude them from every future send.

## 5. Compliance checklist (run before every send)

- [ ] Every recipient explicitly opted in to Markoholics email (no
      scraped or bought contacts on the list).
- [ ] The email clearly discloses the Founder Focus Live feature as paid.
- [ ] The featured founder has approved the final interview content,
      including the video and transcript, before the send.
- [ ] A working unsubscribe link is present and tested.
- [ ] The registered business address is present in the email footer.
- [ ] The sender name and subject line are accurate and not misleading.
- [ ] **India (DPDP Act):** consent was collected with a clear purpose
      (receiving Markoholics email / being featured), is specific (not
      bundled with unrelated consents), and can be withdrawn as easily
      as it was given (the unsubscribe link).
- [ ] **EU/UK (GDPR), where any recipient is based there:** the lawful
      basis is consent; the data subject's right to withdraw consent,
      access their data, and request erasure is honoured on request
      (contact the registered email address).
- [ ] **US (CAN-SPAM), where any recipient is based there:** the email
      is not misleading, the "from" line is accurate, the physical
      postal address is included, and the unsubscribe request is
      honoured within the legally required window.

## What this branch does not build

No scheduled sends, no email templates, no list-management UI, and no
integration with an email service provider for this feature. The site
owner selects the list and sends from their own email tool, using the
published `/founder-focus/<slug>` page as the thing being promoted.
