# CodeBreakers GCEK — Legal & Security Architecture Audit Report

**Repository Audited:** `d:\codes\CCW` (Public Showcase Website — `https://www.cbgcek.dev`)  
**Ecosystem Sibling Platforms (External to This Repository):**
- Member Platform: `https://apps.cbgcek.dev`
- Forms Platform: `https://forms.cbgcek.dev`
- Hackathon & Blogs Portals: `https://hackverse.cbgcek.dev`, `https://blogs.cbgcek.dev`

**Institution:** Government College of Engineering Kalahandi (GCEK), Bhawanipatna, Odisha, India  
**Status:** Technical audit completed on `d:\codes\CCW`; institutional legal sign-off and backend inspection of `apps.cbgcek.dev` / `forms.cbgcek.dev` remain **Pending Institutional Approval & External Repo Audit**.

---

## 1. Existing Architecture Identified in `d:\codes\CCW`

| Dimension | Audited Implementation in `d:\codes\CCW` |
|---|---|
| Framework & Runtime | Next.js (`16.4.6` App Router) built and deployed via Vite + `vinext` (`1.4.7`) + `@vinext/cloudflare` (`1.5.0`) + Wrangler (`4.171.0`) to Cloudflare Workers (`dist/server/wrangler.json`). |
| Language & Styling | TypeScript (`@typescript/typescript6`), React `19.3.1`, Sass Modules (`sass`), Zustand (`5.1.0`), Lenis (`1.3.30`), Lucide React (`1.78.0`). |
| Database / ORM | **None in `d:\codes\CCW`.** Member accounts, DB models, registrations, attendance, certificates, and payments live on external platforms (`apps.cbgcek.dev`, `forms.cbgcek.dev`). |
| Authentication & Sessions | **None in `d:\codes\CCW`.** Google/GitHub OAuth and user sessions live on `apps.cbgcek.dev` (linked externally from navigation). |
| Public Routes | `/`, `/about-us`, `/events`, `/events/[slug]`, `/developers`, `/developers/leads`, `/developers/devs`, `/developers/alumni`, `/contact`, `/privacy`, `/terms`, `/legal`, `/legal/[slug]` (17 documents), `/api/og`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`. |
| Personal Data Published in Static Bundle | Names, roles, handles, external social links, and portrait images in `src/data/leadsData.ts`, `src/data/devData.ts`, `src/data/alumniData.ts`, `src/data/inchargesData.ts`, and campus photos in `src/data/galleryItems.ts`, plus faculty quotes/student feedback in `src/data/testimonials.ts` and club contact emails (`cse.codebreaker@gcekbpatna.ac.in`, `codebreakersgcekalahandi@gmail.com`). |
| Third-Party Requests on Public Site | Google Fonts (CSS/WOFF2), Google Maps (`www.google.com/maps/embed` on `/contact` — now consent-gated), Cloudflare CDN/Workers serving, external outbound links to GitHub, LinkedIn, Instagram, Discord, X, YouTube, GCEK portal, and `apps.cbgcek.dev` / `forms.cbgcek.dev`. |

---

## 2. Gap Findings Prior to This Implementation

1. **Minimal Legacy `/privacy` & `/terms` Pages:** Previously contained brief placeholder club text without statutory DPDP notices, Indian legal distinctions, grievance redressal officer fields, child/minor provisions, media takedown mechanisms, or third-party vendor disclosures.
2. **Missing Consent Layer & Ungated Google Maps Iframe:** `/contact` loaded a third-party `www.google.com/maps/embed` iframe unconditionally on page load without user consent, and no purpose-specific consent store or banner existed.
3. **No Dedicated Grievance / Data Rights / Deletion / Media Opt-Out Channel:** Students, parents, or public visitors lacked a structured grievance/deletion/takedown workflow with tracked reference numbers.
4. **Pending Institutional Legal Attribution:** Website footer/policies lacked explicit separation between club student coordinators, GCEK Faculty Advisor supervision, and pending Data Fiduciary designation.
5. **No HTTP Security Response Headers Configured in `next.config.mjs`:** Baseline headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`) were absent.
6. **Backend Platforms Outside Workspace Scope:** Full DPDP/SPDI database logging (`ConsentEvent`, `UserConsentState`, `GrievanceTicket`, `ParentalConsentRecord`, `PaymentReceipt`, `MediaConsentRecord`, `AuditLog`) cannot reside inside a static/SSR-only public showcase worker (`d:\codes\CCW`) and must be enforced inside `apps.cbgcek.dev` and `forms.cbgcek.dev`.

---

## 3. Compliance & Engineering Implemented in `d:\codes\CCW`

- Added `src/data/legal/` (`legalConfig.ts`, `legalTypes.ts`, `coreDocs.ts`, `studentMediaDocs.ts`, `operationsDocs.ts`, `index.ts`) providing 17 modular legal documents under `/legal` and `/legal/[slug]`, plus canonical `/privacy` and `/terms`.
- Implemented purpose-specific consent store (`src/lib/consent/consentStore.ts`) with strict opt-in defaults (`false` for all optional purposes), non-essential external embed gating, append-only local audit log (`cb_consent_history_v1`), cookie persistence (`cb_consent_v1`), and instant withdrawal.
- Built equal-weight `<ConsentBanner />` and `<PreferencesModal />` (`src/components/legal/ConsentBanner.tsx`), footer `<PrivacyChoicesButton />`, `<ConsentMapEmbed />` on `/contact`, and accessible `<GrievanceIntake />` (`CB-GRV-YYYYMMDD-XXXX` reference generator) on `/legal/grievance-redressal` and `/legal/data-deletion-policy`.
- Configured baseline security headers in `next.config.mjs`.
- Updated `Footer.tsx`, `sitemap.ts`, and `src/lib/atlas/catalog.ts` so all legal pages and privacy choices remain discoverable across the site.

---

## 4. Non-Destructive Backend Blueprint for Sibling Platforms (`apps.cbgcek.dev` & `forms.cbgcek.dev`)

- Because `d:\codes\CCW` contains no database or auth backend, **no destructive migrations apply here**.
- Server-side PostgreSQL/Prisma additive migration blueprints for `apps.cbgcek.dev` and `forms.cbgcek.dev` are documented in `docs/compliance/consent-architecture.md` and `docs/compliance/child-protection.md`.
- Any external platform changes must first audit their separate repositories without breaking active student logins, existing form submissions, or hackathon records.
