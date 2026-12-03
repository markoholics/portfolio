# Signal Noir redesign: plan

Branch: `redesign/signal-noir`. Nothing in this branch touches `main`'s
equivalent (`claude/markoholics-portfolio-site-t65wgq`, the live
production branch) or `markoholics.com`/`www.markoholics.com`.

## Repo findings (what's actually here)

- **Stack**: Next.js 16.2.9, App Router, React 19, Tailwind v4 (CSS-variable
  tokens in `src/app/globals.css` + utility classes), Framer Motion already
  a dependency. No component library, no CMS.
- **Content**: the blog is one typed array, `src/lib/blog.ts`
  (`BlogPost[]`), rendered by `src/app/blog/[slug]/page.tsx`. It holds
  exactly the 19 posts the brief lists, including both PHP posts
  (`php-website-security-vulnerabilities`,
  `take-php-website-offline-without-stopping-business`). No MDX, no
  database, no headless CMS.
- **Mini apps**: Fit Check (`src/lib/fit-check`, `src/components/fit-check`,
  `src/app/api/fit-check`), GTM Index (`src/lib/gtmIndex`,
  `src/components/gtm-index`, `src/app/api/gtm-index`) and Happy Hour
  (`src/content/roundtable.ts`, `src/components/roundtable`,
  `src/app/api/interest` + `src/app/api/one-to-one`) are each self-contained
  feature folders with their own README, Zod validation, Resend email
  sending, and optional Supabase/Slack/Make webhook fan-out, all gated by
  env vars that are **unset** in this sandbox (so forms currently no-op on
  email/Supabase here, same as earlier in this session).
- **Hosting**: one Vercel project (`prj_kYlB1TDkteDRwsia27n2emVXrDov`).
  `www.markoholics.com` and `markoholics.com` are custom domains on it;
  its production branch is `claude/markoholics-portfolio-site-t65wgq`
  (confirmed in `CLAUDE.md`). Every other deployment on this project
  (including any branch preview) already sits behind Vercel's own
  deployment-protection SSO, per the project's
  `ssoProtection: all_except_custom_domains` setting, so a
  `redesign/signal-noir` preview is already unreachable from the live
  domain and requires a Vercel login to open. I have not changed, and will
  not change, that setting.
- **Analytics/preserved assets confirmed present**: `MetaPixel.tsx`,
  `GoogleAnalytics.tsx`, per-route `opengraph-image.tsx` files, dynamic
  `src/app/sitemap.ts` and `src/app/robots.ts`,
  `src/components/AiCitationStack.tsx` (the Claude/ChatGPT/Perplexity/
  Gemini footer prompt buttons the brief calls "footer AI assistant
  buttons"), `PartnerStack.tsx` and `StrategicPartners.tsx`.

## Page inventory

| Route | Brief status | Notes |
|---|---|---|
| `/` | Redesign | Only fully redesigned page |
| `/services` | Keep + add section | Micro packages band appended below existing offers |
| `/work`, `/work/eqrgen`, `/work/byosync` | Untouched | Shell only |
| `/fit-check` | Untouched | `#pricing` anchor preserved |
| `/gtm-index` | Untouched | `/gtm-audit` 301s here (new) |
| `/happy-hour` | Untouched | `#formats` anchor preserved |
| `/blog`, `/blog/<19 slugs>` | Untouched | Shell only |
| `/about`, `/contact`, `/privacy`, `/terms` | Untouched | Shell only |
| `/micro-packages` | New | Section 6 |
| `/founder-focus`, `/founder-focus/apply`, `/founder-focus/[slug]` | New | Section 6b |
| `/dashboard-demo` | New | Section 7 |
| `/gtm-audit` | Redirect only | 301 → `/gtm-index` |

11 core routes + 2 case studies + 19 blog posts = 32, matching the brief's
count exactly. I'll enumerate the full list in `scripts/check-urls.ts`
rather than retype it twice here.

## Component list (new work only)

- **Shell**: `components/shell/SiteHeader.tsx` (restyled nav, regrouped per
  section 3, "More" drawer), `SiteFooter.tsx` (adds "Previously in GTM"
  link, keeps every existing link/button), `PreviewBanner.tsx` (fixed
  "Preview build, not live" label, flag-gated).
- **Tokens**: `styles/tokens.css` (Signal Noir CSS variables) imported once
  from `globals.css`; `next/font` loaders for Space Grotesk, Inter,
  JetBrains Mono in a new `fonts.ts`.
- **Home** (`src/app/page.tsx` redesign): `HeroPipelinePanel.tsx` (animated,
  `prefers-reduced-motion`-safe), `SignalTicker.tsx`, `DiagnosisCards.tsx`,
  `MicroPackagesBand.tsx`, `FounderFocusStrip.tsx`, `DashboardTeaser.tsx`,
  `FitFilter.tsx`, `AuditHandoffBand.tsx`. Reuses existing
  `ServicesSection.tsx`, the four-phase system section, proof/testimonial
  section and FAQ accordion with restyling only, not rewritten copy.
- **Micro packages**: `config/pricing.ts` (new, typed, `live`/`hypothesis`
  status per price; does not touch where Sprint/Engine/Partner prices
  already live), `app/micro-packages/page.tsx`,
  `components/micro-packages/CurrencyToggle.tsx` (localStorage-backed),
  `ComparisonTable.tsx`.
- **Founder Focus**: `content/founder-focus.ts` (interview content file,
  one fictional sample clearly labelled), `app/founder-focus/page.tsx`,
  `app/founder-focus/apply/page.tsx` + `ApplyForm.tsx` (reuses the existing
  Resend/Supabase pattern from Fit Check's lead capture, not a new
  backend), `app/founder-focus/[slug]/page.tsx`,
  `docs/founder-focus-distribution.md`.
- **Dashboard demo**: `data/demo-dashboard.ts`, `app/dashboard-demo/page.tsx`
  with three client-state-only tabs, `docs/dashboard-phase2.md`.
- **Infra**: preview-flag helper (`lib/preview.ts` reading
  `NEXT_PUBLIC_IS_PREVIEW`), `app/robots.ts` branching on it,
  `scripts/check-urls.ts`.

## Order of work (one commit per step, build+lint+test after each)

1. Preview safeguards: flag, `noindex` header + `robots.ts` branch,
   `PreviewBanner`, Meta/GA pixel gating. Nothing user-visible changes yet.
2. Tokens, fonts, new header/footer shell (applied everywhere, content
   unchanged).
3. Home page redesign.
4. `config/pricing.ts` + `/micro-packages`.
5. Micro packages band on `/services` (append only).
6. `/founder-focus` + apply form + interview template +
   `docs/founder-focus-distribution.md`.
7. `/dashboard-demo` + `docs/dashboard-phase2.md`.
8. Nav regrouping, `/gtm-audit` → `/gtm-index` redirect, sitemap additions,
   structured data for new pages.
9. Shell pass over every preserved page, fixing only contrast/visual
   breakage under the new tokens, no copy/markup/logic changes.
10. `scripts/check-urls.ts`, content-diff check, QA, Vercel preview
    deployment, `docs/go-live-checklist.md`.

## Risks / open questions (see also section 11 of the brief, unanswered)

- **Deployment protection vs. "open and review"**: since every non-custom-
  domain deployment on this project requires Vercel SSO, you'll need to be
  logged into the Vercel account/team that owns this project to open the
  preview URL I'll give you. I'm not disabling that protection — it's an
  account-level setting, not something scoped to one branch, and turning
  it off would also expose every other branch's previews. Flag if you'd
  rather I request a separate, unprotected project instead.
- **Supabase/Resend/etc. are unconfigured in this sandbox already**: Fit
  Check, GTM Index and Happy Hour forms already don't send real email or
  write to Supabase here (no API keys set), so the brief's "forms must not
  email real leads from preview" requirement is satisfied by the current
  environment's lack of secrets, not by new code. If you add real secrets
  to the **preview** Vercel environment later, I still need the
  `NEXT_PUBLIC_IS_PREVIEW` gating in step 1 to stop them firing for real
  even then — that work still happens, this just means I can't end-to-end
  verify "no email sent" against a live Resend key from here.
- **Razorpay test mode**: `/gtm-audit`'s existing Razorpay checkout already
  reads `RAZORPAY_KEY_ID`/`NEXT_PUBLIC_RAZORPAY_KEY_ID`; neither Founder
  Focus nor any new page in this brief builds a checkout (Founder Focus
  Live uses an external hosted payment link via `FOUNDER_FOCUS_PAYMENT_URL`,
  left empty), so there's no new payment surface to worry about in test
  mode, only the existing one, which I am not touching.
- **Open questions per section 11 of the brief** (need your answers before
  those exact pieces of copy/config can be finished; everything else can
  proceed and show `[PLACEHOLDER]`/draft markers in the meantime):
  USD prices and final names for the micro packages; Founder Focus's
  monthly cap, INR price, verified email list size, interview question
  set, and payment/booking links; the WhatsApp number (this repo already
  has `NEXT_PUBLIC_WHATSAPP_NUMBER`, currently unset, reused rather than
  duplicated), registered address (the existing `organizationJsonLd` in
  `src/lib/seo.ts` already has one — reused, not reinvented, unless you
  want a different one for new pages), logo files, and whether any
  preserved page should get a deeper restyle after you've seen the
  preview.
- **Nav fit**: the live nav (`src/lib/data.ts` → `navLinks`) already has 8
  items and is tuned tightly across breakpoints (a prior session in this
  same conversation had to rebalance it twice for exactly this reason,
  see git history on the live branch). Adding 3 more items as literal nav
  links would not fit at any width; per the brief's own fallback, I'll
  keep Services, Work, Fit Check, Blog, Happy Hour in the bar and move
  About, GTM Index, Contact, Micro packages, Founder Focus and Dashboard
  demo into a "More" menu with a mobile drawer, rather than guess a
  different split.

## Status: all 11 steps above are done

Every step landed as its own commit on `redesign/signal-noir` (see git
log), building and passing lint/tests/build after each one. This section
replaces the earlier "what I'm not doing yet" with what actually shipped
and what's still open.

### Mockup as the visual source of record

Partway through this pass, a concrete HTML mockup (four boards: Home,
Offers and pricing, Live dashboard, Free GTM audit) was supplied. Its
decompressed CSS confirmed the brief's section 4 palette exactly (ground
`#09090B`, raised `#111115`, line `#23232B`/`#2E2E38`, text `#F4F4F1`,
body `#B4B4BF`, muted `#8A8A96`, accent `#4D82FF`/`#7AA2FF`, signal
`#6FE3FF`, on-accent `#06070A`), Space Grotesk/Inter/JetBrains Mono, and
its five keyframes (tick, pulse, grow, feed, scan) -- no hex conflict to
resolve. `globals.css`'s `--sn-*` tokens, the home page's Hero/
SignalTicker/Diagnosis/offers-ladder/dashboard-teaser/proof/fit-filter/
audit-band sections, and `/dashboard-demo`'s tabs were all built against
this mockup's actual markup and copy where it didn't conflict with
protected content.

One deliberate exception: the mockup's own "Offers and pricing" board
shows **four** tiers (adds a "Done For You" tier at "from ₹60,000/month")
and its own placeholder proof figures ("£500K+", "10%", "360+", each
flagged "confirm before publishing" in the mockup's source). Neither is
used: the brief's section 6 explicitly specifies **three** micro
packages (Founder Voice, Done With You, Do It Yourself) and section 2
protects today's real proof figures from being rewritten or invented.
Where the mockup's content and the brief's/repo's protected content
conflict, the protected content wins; the mockup's CSS and layout
patterns are still reused throughout.

### What got built, step by step

1. **Tokens/fonts/shell**: full `--sn-*` system in `globals.css` (exact
   hex above), `next/font` for Space Grotesk 500/600/700, Inter
   400/500/600, JetBrains Mono 400/500 (new), the brief's five keyframes
   plus `prefers-reduced-motion` guards, and a real restyle of `Nav.tsx`
   (not just its mobile drawer) and `Footer.tsx` (not just its
   background).
2. **Home page**: the full 13-section order from brief section 5,
   replacing the earlier placeholder `SignalBands` teaser. The existing
   hero copy/CTAs are preserved verbatim per the brief's own instruction.
   Dropped from home in this pass (content untouched in its own file,
   just not linked from home any more): the AI workflow stack table, the
   old bottom CTA band, the GTM Index teaser (superseded by the new audit
   band) and the "Trusted by founders" client strip (now redundant with
   Proof's case study cards). **Flagging for your approval**: if you'd
   rather any of these stay on the homepage, say so and I'll re-add them.
3. **`config/pricing.ts` + `/micro-packages`**: three packages, INR/USD
   toggle persisted to `localStorage`, hypothesis/confirmed/live
   statuses, "Draft price" marker shown only when
   `NEXT_PUBLIC_IS_PREVIEW` is set, comparison table, links to
   `/fit-check` and `/services`.
4. **Micro packages band on `/services`**: appended below the existing
   offers, no prices shown there, reuses the home page's band component.
5. **`/founder-focus` + `/apply` + `/[slug]` + distribution docs**: one
   fictional, clearly labelled sample interview; `[LIST SIZE]`,
   `[N per month]`, `[INR TBC]` placeholders; "Coming in the live build"
   states for the empty payment/booking links; application form writes
   to Supabase + emails the team, mirroring the existing contact-form
   pattern exactly.
6. **`/dashboard-demo` + `data/demo-dashboard.ts` + phase-2 doc**: three
   tabs matching the mockup's Dashboard board, fictional company names
   only, "Illustrative data" on every view.
7. **Nav/sitemap/structured data**: regrouping and the new persistent
   GTM Index button landed in step 1 (components, not a separate pass);
   sitemap gained `/micro-packages`, `/dashboard-demo`, `/founder-focus`,
   `/founder-focus/apply` and real interview slugs; every new page has
   its own `WebPage`/`Article`/`Person` JSON-LD. The `/gtm-audit`
   redirect was skipped (see below).
8. **Shell QA pass**: built locally, screenshotted home, services,
   fit-check, happy-hour, both PHP blog posts, both case studies,
   gtm-index, about, contact, privacy, terms, micro-packages,
   founder-focus and dashboard-demo at desktop and mobile widths. No
   preserved page needed a style override -- the existing black/white/
   cyan palette already reads cleanly against the new dark Nav/Footer
   shell.
9. **`scripts/check-urls.ts`**: verified against a local production
   build -- all 32 original URLs return 200, `/gtm-audit` returns 200
   (not a 301, by design), and every content-identity check (Fit Check
   pricing, GTM Index hero, both case studies' figures/testimonials,
   both PHP posts) passes.
10. **`docs/go-live-checklist.md`**: written, not executed.

### Resolved conflict: `/gtm-audit` → `/gtm-index` redirect (skipped)

The brief's section 3/8 asks for a 301 from `/gtm-audit` to `/gtm-index`.
This repo's `/gtm-audit` is a real, live landing page with its own
working Razorpay Standard Checkout (`src/app/api/gtm-audit/*`), not a
placeholder. Adding the redirect would 301 away a page mid-checkout flow
for anyone who has it bookmarked or linked from an ad campaign. Per the
brief's own rule ("if an instruction conflicts with what the repo
actually does, follow the repo"), **no redirect was added**. `/gtm-audit`
keeps returning 200 on its own content, confirmed by
`scripts/check-urls.ts`.

### Still open (need your input; everything else works today with these as visible placeholders)

- USD prices for Founder Voice and Done With You, and the Do It Yourself
  price (all `[PRICE]`/`[USD TBC]` today).
- Founder Focus Live's INR price (`[INR TBC]`), monthly interview cap
  (`[N per month]`), confirmed email list size
  (`NEXT_PUBLIC_FOUNDER_FOCUS_REACH`, shows `[LIST SIZE]`), and
  `FOUNDER_FOCUS_PAYMENT_URL`/`FOUNDER_FOCUS_BOOKING_URL` (both empty,
  "Coming in the live build" shown instead).
- Real client/partner logo files for the Proof section (currently
  bracketed placeholders alongside the real client names).
- A real founder photo and an unlisted video URL per real Founder Focus
  interview, once one exists (`src/content/founder-focus.ts`).
- Whether you want the AI workflow stack / old CTA band / GTM Index
  teaser / client strip (dropped from home, see step 2 above) restored
  somewhere.
- `gtm-audit`'s own prior design is untouched by this branch; if you'd
  like it brought into Signal Noir visually at some point, say so and
  I'll scope that as its own pass rather than guessing at it here.

### Vercel build note (no code change needed)

After the final commit (`ae08c83`), the `markoholics-portfolio` Vercel
project's build failed once with `Module not found: Can't resolve
'@vercel/turbopack-next/internal/font/google/font'` / `next/font/google
queries have exactly one entry`, pointing at the JetBrains Mono loader in
`src/app/layout.tsx`. The `portfolio` project built the identical commit
successfully in the same window, and a local `npm run build` (Turbopack)
has succeeded on every run throughout this task, including after the
JetBrains Mono loader was added. A plain retry of the same commit (no
code change) on `markoholics-portfolio` then built successfully too, and
the failed deployment's own logs showed it had restored a Turbopack
build cache from a previous deployment right before hitting the font
module-resolution error. Taken together, this points to a one-off,
cache-related Turbopack/`next/font/google` flake on Vercel's build
infrastructure rather than a bug in this branch's font setup -- both
Vercel projects are confirmed `READY` on `ae08c83` as of this writing.
If a future deploy on this branch hits the same error, a plain retry (or
a redeploy with the build cache cleared) is the fix, not a code change.
