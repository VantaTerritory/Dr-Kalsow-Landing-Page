# Dr. Sergei Kalsow — Conversion Landing Page

Single-purpose, high-conversion landing page for **Dreams Plastic Surgery / Dr. Sergei Kalsow, MD** (NYC + Miami). Destination for **paid Meta + Google Ads** traffic. One goal: turn a click into a **booked consultation** (form lead + click-to-call).

This is a **standalone Next.js page and the conversion endpoint** — independent of the practice's Squarespace/WordPress sites. Don't couple anything here to those platforms.

## Stack

- **Next.js 16** (App Router) + TypeScript — *(spec said 15; `create-next-app@latest` ships 16, strictly newer, same App Router. Downgrade if a hard constraint exists.)*
- Tailwind CSS v4 (design tokens ported to `@theme` in `app/globals.css`)
- Radix UI primitives (shadcn-style, owned in `components/ui`) — avoids shadcn's theme machinery clashing with the Aubergine tokens
- `next/font` for Cormorant Garamond + Inter (no render-blocking font link)
- Resend for lead email · Meta CAPI + GTM for tracking
- Deploy: Vercel

## Setup

```bash
npm install
cp .env.example .env.local   # fill in (all optional — page degrades gracefully)
npm run dev
```

Build / production:

```bash
npm run build && npm start
```

The page renders fully **without** any env vars: tracking no-ops, and leads are logged to the server console instead of emailed.

## Design system

Single source of truth = the **Aubergine** direction in `../Dr. SK/design-tokens.css` + `index.html` (pixel reference). Ported into `app/globals.css` (`@theme` + component classes). Fonts: Cormorant Garamond (display) + Inter (sans). Do not introduce a new aesthetic.

## Content

All practice facts live in **`lib/site-config.ts`** (single source of truth) and **`lib/procedures-config.ts`** (procedure data → cards + variants). Change copy/CTA/labels there, not in components.

- **Primary CTA** is `siteConfig.cta.primary` ("Book Your Consultation") — swap to A/B test without touching code. Never use "Submit"/"Send" or "Call Our Office".

### TODOs flagged in code

- **Miami / Florida Division** address, hours, phone — `lib/site-config.ts` (`locations[1]`). Confirm with client.
- **Production domain** — `siteConfig.meta.url`.
- **Before/after pairing** — the gallery slider (`ResultsGallery` → `BeforeAfterSlider`) is fed two real gallery crops as a demo. Replace with a TRUE paired before/after of the same patient. Visually QA all gallery images before launch (prefer face/profile; ensure none are explicit).
- **Hero video** — `public/video/brand-hero.mp4` (~20MB) and `safe-fb-ad.mp4` (~38MB) were downloaded but are NOT used (would hurt LCP). If you want ambient hero video, compress heavily and lazy-load behind the static poster — the portrait must paint first.

## Conversion flow

1. Lead form (`components/sections/LeadForm.tsx`) → `POST /api/lead` (Zod validation + honeypot + time-trap) → Resend email → returns a random `leadId` (= conversion `event_id`).
2. Client hashes email/phone (SHA-256), stashes `{eventId, hashed…}` in `sessionStorage`, redirects to **`/thank-you`**.
3. **All conversions fire on `/thank-you`** (generic, health-context-free URL) — never on a procedure-bearing page.

## Tracking — Meta + Google (health-restricted domain)

A plastic-surgery domain is classified by Meta as **Health & Wellness**, triggering domain-level data-sharing restrictions. This build is compliant by design — misconfigure it and conversions get silently blocked while ads still spend.

### Architecture

- **GTM** (`NEXT_PUBLIC_GTM_ID`) is the tag hub.
- **Google Consent Mode v2** defaults to *denied* (set inline before GTM, see `lib/tracking.ts → CONSENT_DEFAULT_SNIPPET`); the CMP banner grants it.
- **Server-side** sending: Meta CAPI (`/api/capi`) + Google Ads Enhanced Conversions (via GTM tag).

### Events (all consent-gated)

| Event | Where | Google | Meta |
|---|---|---|---|
| Page view | all | GA4 `page_view` | Pixel `PageView` |
| Form start | form focus | GA4 `form_start` (`form_start` dataLayer) | — |
| Click-to-call | `tel:` links | GA4 + Ads conv (`click_to_call`) | custom `CallClick` |
| Lead complete | `/thank-you` | GA4 `generate_lead` + Ads conversion (EC) | custom **`ContactComplete`** (Pixel + CAPI, deduped by `event_id`, scrubbed) |

The site pushes neutral `dataLayer` events; **you wire the actual GA4 / Ads / Meta tags inside GTM** off those events.

### GTM container — wire these tags

1. **GA4 config** tag (Consent Mode-aware) on All Pages.
2. **GA4 event** tags for `form_start`, `click_to_call`, `generate_lead` (trigger = custom event `lead_complete`).
3. **Google Ads conversion** + **Enhanced Conversions for Leads**: on `lead_complete`, map `enhanced_conversion_data.sha256_email_address` / `sha256_phone_number` (already hashed in the dataLayer).
4. **Meta base Pixel** is loaded by the app (consent-gated) — do NOT also load it in GTM (double-fire). If you prefer GTM-managed Pixel, remove `loadMetaPixel()` from `lib/tracking.ts`.

### Meta — compliance checklist (do before relying on data)

- [ ] **Verify the domain** in Business Settings → Brand Safety → Domains.
- [ ] Configure **Aggregated Event Measurement (AEM)** with prioritized events; include the neutral **`ContactComplete`** event.
- [ ] **Register/approve `ContactComplete`** in Events Manager before relying on it. Never use the standard `Lead`/`generate_lead` name, and never name an event after a procedure.
- [ ] After launch, check the domain's **restriction tier** and **Event Match Quality** in Events Manager.
- [ ] If the domain lands in a hard-restricted tier, fall back to **Meta Lead Ads / Instant Forms** (fully compliant) for lead capture.
- [ ] **Do NOT** build website-activity custom audiences, retargeting, or lookalikes from procedure-page visits — restricted for health domains.

### Payload is procedure-free by design

Everything sent to Meta (Pixel + CAPI) carries: neutral event name, hashed email/phone (consent only), `fbp`/`fbc`, IP, UA, and a generic `/thank-you` source URL. **No** URL path/query, `content_name`/`content_category`, procedure, condition, or intent. The `/api/capi` route sends **no** `custom_data`. This holds across all per-procedure variants.

### Ad-creative policy (separate from the LP)

The before/after gallery lives **on the LP** (behind tap-to-reveal + 18+), never in the ad. Meta **ad creative** may **not** use before/after, nudity, or "ideal body" / negative-self-perception framing. OG image is the doctor portrait — never a before/after.

## Performance & a11y

- LCP target < 2.5s: hero portrait is `priority` + preloaded; everything else lazy. Fonts via `next/font` (`display: swap`). GTM `afterInteractive`; Meta Pixel only after consent.
- Motion (`Reveal`, `CountUp`, slider, marquees, sticky CTAs) is `prefers-reduced-motion`-aware and animates transform/opacity only (no layout shift).
- JSON-LD: `Physician`/`MedicalBusiness` + `AggregateRating` + `FAQPage` (`lib/schema.ts`).
- WCAG AA: labelled inputs, focus states, alt text, accessible accordion/slider, AA contrast.

## Per-procedure variants

Architecture is data-driven. To spin up `/rhinoplasty`, `/bbl`, etc.: create `app/(variants)/[slug]/page.tsx`, reuse the `app/page.tsx` composition, and pass procedure props to `<Hero>` (headline/sub/defaultProcedure) and `<ResultsGallery defaultFilter>` from `lib/procedures-config.ts` (see the `// VARIANT TEMPLATE` block there). Keep the conversion/tracking layer identical and the Meta payload procedure-free.

## Structure

```
app/            layout (fonts, consent, GTM, JSON-LD) · page · thank-you · api/lead · api/capi
components/
  layout/       Header · MobileCtaBar · Footer
  sections/     Hero · MembershipStrip · TrustBar · Authority · ResultsGallery ·
                FeaturedProcedures · Press · SocialProof · LeadForm · LeadFormSection ·
                Faq · Locations · FinalCta · ThankYouClient
  proof/        BeforeAfterSlider (interactive) · BeforeAfterMarquee (no-link banner)
  motion/       Reveal · CountUp  (reduced-motion aware)
  tracking/     ConsentBanner · GtmScript · useTracking
  ui/           accordion (Radix) · Eyebrow/ornaments · CallLink
lib/            site-config · procedures-config · lead-schema · tracking · hashing · schema · utils
public/img/     portrait · logo (board badges) · team · gallery   public/video/ (unused, see TODO)
```
