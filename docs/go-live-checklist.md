# Go-live checklist: redesign/signal-noir

This is a checklist for the site owner to run manually when they decide
to deploy this redesign to the real domain. Nothing in this document has
been executed by this branch -- no merge, no DNS change, no production
env var change, no re-enabled pixel. It is documentation only.

## 1. Review

- [ ] Open the Vercel preview URL for `redesign/signal-noir` and review
      every new surface: `/`, `/micro-packages`, `/founder-focus`,
      `/founder-focus/apply`, `/founder-focus/sample-fictional-interview`,
      `/dashboard-demo`.
- [ ] Spot check the preserved pages under the new shell: `/services`,
      `/fit-check`, `/happy-hour`, `/gtm-index`, `/about`, `/contact`,
      `/privacy`, `/terms`, a few `/blog/<slug>` posts (including both
      PHP posts), `/work/eqrgen`, `/work/byosync`.
- [ ] Run `BASE_URL=<preview-url> npx tsx scripts/check-urls.ts` against
      the preview and confirm it reports "All checks passed."
- [ ] Decide on every `[PLACEHOLDER]` / `[TBC]` value still in the code
      (see "Open placeholders" below) before or shortly after go-live.

## 2. Merge

- [ ] Open a PR from `redesign/signal-noir` into the production branch
      (`claude/markoholics-portfolio-site-t65wgq`), or fast-forward merge
      it, once the review above is done. This branch's own PR
      (markoholics/portfolio#26) already tracks this.
- [ ] Do NOT merge until the review above is complete. Merging this
      branch's target deploys to the live markoholics.com domain.

## 3. Environment variables (production Vercel environment)

Set these on the **Production** environment only (never copy the
Preview environment's `NEXT_PUBLIC_IS_PREVIEW=true` across):

- [ ] `NEXT_PUBLIC_IS_PREVIEW` -- leave **unset** (or `false`) in
      Production. This is the single flag that gates noindex, the
      preview banner, and every preview-only "Draft price" /
      "Coming in the live build" state.
- [ ] `NEXT_PUBLIC_NEWSLETTER_URL` -- the real Previously in GTM
      newsletter URL, so the footer link activates.
- [ ] `NEXT_PUBLIC_FOUNDER_FOCUS_REACH` -- the real, confirmed opted-in
      list size, so `/founder-focus` stops showing `[LIST SIZE]`.
- [ ] `FOUNDER_FOCUS_PAYMENT_URL` -- the real hosted payment link (e.g.
      a Razorpay Payment Link) for Founder Focus Live, so the "Coming in
      the live build" state on the payment CTA goes away. (Note: this
      branch's Founder Focus Live CTA currently links to the apply form,
      not a checkout -- wire this env var in wherever the live build
      adds a direct payment link, per brief section 6b: "Do not build a
      checkout.")
- [ ] `FOUNDER_FOCUS_BOOKING_URL` -- the real booking link for the paid
      tier's video interview.
- [ ] Confirm `NEXT_PUBLIC_WHATSAPP_NUMBER`, `RESEND_API_KEY`,
      `RESEND_FROM_EMAIL`, `NOTIFY_EMAIL`, `SUPABASE_URL`,
      `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`,
      `NEXT_PUBLIC_META_PIXEL_ID`, and the Razorpay keys are all set on
      Production exactly as they already are today (this branch does
      not change any of them).
- [ ] If a `founder_focus_applications` table does not already exist in
      the production Supabase project, create it (mirrors
      `contact_submissions`: name, email, company, role, website,
      linkedin, country, one_liner, tier, publish_consent,
      email_consent, created_at).

## 4. Domain

- [ ] No domain changes are needed -- this redesign deploys to the same
      production Vercel project and domain the site already uses.
- [ ] Confirm `markoholics.com` / `www.markoholics.com` still point at
      the production deployment after the merge (Vercel does this
      automatically for the production branch; this is a verification
      step, not an action).

## 5. Redirects

- [ ] No new redirect ships with this merge. The brief's suggested
      `/gtm-audit` -> `/gtm-index` redirect was deliberately NOT added
      (see docs/redesign-plan.md): `/gtm-audit` is a live page with its
      own working Razorpay checkout, and redirecting it away would break
      that checkout. If a redirect is still wanted, it needs its own,
      separate decision about what happens to the existing checkout
      flow and its customers -- not a blind copy-paste of the brief's
      suggestion.

## 6. Remove noindex / SEO

- [ ] Confirm `NEXT_PUBLIC_IS_PREVIEW` is unset on Production (see
      section 3) -- this alone removes the `noindex, nofollow` robots
      meta tag and the "disallow everything" `robots.txt` branch
      (`src/app/robots.ts`), and removes the fixed "Preview build, not
      live" banner.
- [ ] Resubmit `sitemap.xml` in Google Search Console (now includes
      `/micro-packages`, `/dashboard-demo`, `/founder-focus`,
      `/founder-focus/apply`, and real (non-fictional) interview slugs).
- [ ] Spot check the new pages' Open Graph previews and canonical URLs
      once live.

## 7. Re-enable analytics / pixel

- [ ] Confirm the Meta Pixel and Google Analytics components
      (`src/components/analytics/MetaPixel.tsx`,
      `GoogleAnalytics.tsx`) fire on Production -- they already do,
      automatically, as soon as `NEXT_PUBLIC_IS_PREVIEW` is unset; no
      code change is needed, only the env var state from section 3.
- [ ] The new Signal Noir event taxonomy (`cta_audit_click`,
      `micro_packages_click`, `market_toggle`, `dashboard_demo_tab`,
      `founder_focus_apply_start`, `founder_focus_apply_submit`,
      `founder_focus_paid_click`, in `src/lib/analytics.ts`) starts
      firing to `window.gtag` for real the same way, once
      `NEXT_PUBLIC_IS_PREVIEW` is unset.

## Open placeholders to resolve (before or shortly after go-live)

These render as visible bracketed placeholders in the code today and
should be replaced with real values when known:

- Micro package USD prices (`config/pricing.ts`: Founder Voice, Done
  With You both show `[USD TBC]` in the US/USD toggle).
- Do It Yourself price (`config/pricing.ts`: `[PRICE]`).
- Founder Focus Live's INR price (`[INR TBC]` on `/founder-focus`).
- Founder Focus monthly interview cap (`[N per month]`).
- `NEXT_PUBLIC_FOUNDER_FOCUS_REACH` (`[LIST SIZE]`).
- `FOUNDER_FOCUS_PAYMENT_URL` / `FOUNDER_FOCUS_BOOKING_URL` ("Coming in
  the live build" states).
- Real client/partner logo files (Proof section on `/`, logo
  placeholders).
- Founder photo on `/founder-focus/<slug>` (currently a "PHOTO"
  placeholder box; no video files are stored in the repo either --
  `videoUrl` in `src/content/founder-focus.ts` expects an unlisted
  YouTube/Vimeo URL per real interview).
