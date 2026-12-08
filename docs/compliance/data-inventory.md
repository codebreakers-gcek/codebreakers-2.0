# Personal Data Inventory & Ecosystem Data Flow Map

**Scope:** Public Website (`d:\codes\CCW` / `https://www.cbgcek.dev`) plus documented ecosystem flows into external platforms (`https://apps.cbgcek.dev`, `https://forms.cbgcek.dev`).

---

## 1. Data Published / Handled Directly on `d:\codes\CCW` (`cbgcek.dev`)

| Data Category | Source Files in `d:\codes\CCW` | Storage / Runtime | Classification | Notes & Lawful Basis / Readiness |
|---|---|---|---|---|
| **Student Lead, Developer & Alumni Profiles** (Name, role, graduation year/branch where listed, public handle, portrait photo, GitHub/LinkedIn/X/Portfolio links) | `src/data/leadsData.ts`, `src/data/devData.ts`, `src/data/alumniData.ts` | Static build artifacts on Cloudflare Workers | Personal Data (Publicly Displayed) | Requires verified individual notice & Media Showcase / Roster permission record (`apps.cbgcek.dev` / GCEK club sign-off). Do **not** classify ordinary roster names as SPDI. |
| **Faculty In-Charge & Advisors** (Name, designation, department, portrait, quote) | `src/data/inchargesData.ts`, `src/data/testimonials.ts` | Static build artifacts | Institutional Official Profile | Faculty supervision attribution; confirm formal institutional authorization. |
| **Event & Campus Photographs** | `public/images/...`, `src/data/galleryItems.ts`, `src/data/eventsData.ts` | Cloudflare Static Assets | Personal Data (Visual Likeness) | Subject to Media Consent & Takedown Policy (`/legal/media-consent`). Notice & opt-out requests handled via `/legal/grievance-redressal`. |
| **Official Club Email Addresses & Campus Address** | `src/lib/seo/metadata.ts` | Static public metadata | Public Contact Metadata | Official institutional/club channels (`cse.codebreaker@gcekbpatna.ac.in`, `codebreakersgcekalahandi@gmail.com`). |
| **Client Consent Preferences & Local Audit Trail** | `src/lib/consent/consentStore.ts` | Browser `localStorage` (`cb_consent_v1`, `cb_consent_history_v1`) + first-party functional cookie (`cb_consent_v1`, `SameSite=Lax`, max-age 180d) | Functional Preference Metadata | Strictly device-local in `cbgcek.dev`; never sold or shared with ad networks. |
| **Theme & Hero Animation Session Preference** | `src/lib/stores/theme.ts`, `src/app/(public)/AsciiHero.tsx` | Browser `localStorage` (`cb-theme`), `sessionStorage` (`cb_hero_intro_seen`) | Non-Personal UI State | Exempt essential UI state. |
| **Edge Network / HTTP Logs** | Cloudflare Workers (`wrangler.jsonc` observability) | Cloudflare Edge Logs | Network Metadata (IP, User-Agent, Request Path, Timestamp) | Processed strictly for security, DDoS mitigation, uptime, and CERT-In readiness. |
| **Optional Google Maps Campus Embed** | `src/components/legal/ConsentMapEmbed.tsx` (`/contact`) | Third-party iframe (`www.google.com/maps/embed`) | Network Metadata shared with Google LLC **only after user opt-in** | Blocked by default until `externalEmbeds` consent is granted. |

---

## 2. Data Handled Outside `d:\codes\CCW` (External Portals `apps.cbgcek.dev` & `forms.cbgcek.dev`)

*Not collected or persisted inside `d:\codes\CCW`. Audited at ecosystem level for compliance alignment:*

| Category | Fields Likely Handled | Sensitivity / Legal Note | Target Platform |
|---|---|---|---|
| **Member Account & OAuth** | Full name, GCEK email / personal email, Google/GitHub OAuth ID, hashed credentials (if password login exists), role/RBAC tier | Auth tokens/passwords qualify as SPDI under 2011 Rules until May 2027 repeal; enforce MFA for admins & least privilege | `apps.cbgcek.dev` |
| **Academic & Registration Details** | Roll number, branch/department, semester/year, mobile phone number, date of birth / age `<18` indicator | Roll number & phone are personal data (not automatically SPDI); `<18` status triggers Verifiable Parental Consent workflow | `apps.cbgcek.dev`, `forms.cbgcek.dev` |
| **Attendance & Participation** | Session check-ins, workshop logs, hackathon team memberships, leaderboard/certificate IDs | Purpose-bound to club administration & verification; enforce 3-year post-graduation or inactive retention limits | `apps.cbgcek.dev`, `hackverse.cbgcek.dev` |
| **Event Payments (Occasional)** | Order ID, transaction reference, payer name/email, amount, status | **Must use RBI-licensed Payment Aggregator hosted checkout.** Zero raw card/CVV/UPI PIN storage; retain GST/accounting ledgers for statutory period | `apps.cbgcek.dev` / `forms.cbgcek.dev` |
| **Form Uploads & Submissions** | Resumes, project decks, ID proofs (avoid collecting Aadhaar unless strictly required & masked), form answers | Strictly encrypt at rest, restrict faculty/admin access, auto-expire non-selected recruitment uploads | `forms.cbgcek.dev` |

---

## 3. Data-Sharing Boundary

- `cbgcek.dev` (`d:\codes\CCW`) sends **zero form payloads, authentication tokens, or database writes** to `apps.cbgcek.dev` or `forms.cbgcek.dev`. Navigation between platforms occurs via explicit external links (`target="_blank"` with `rel="noopener noreferrer"`).
- External platforms must present their own standalone **DPDP Rule 3 Itemized Notice** before any form submission or OAuth sign-in completes.
