# Third-Party Service & Sub-Processor Register

This register distinguishes vendors currently integrated inside **`d:\codes\CCW` (`https://www.cbgcek.dev`)** from services referenced externally on sibling ecosystem portals (`apps.cbgcek.dev` / `forms.cbgcek.dev`).

---

## 1. Active Infrastructure & Third Parties on `d:\codes\CCW` (`cbgcek.dev`)

| Provider | Role / Category | Data Processed | Storage Location / Region | Trigger Condition | Legal & Transfer Notes |
|---|---|---|---|---|---|
| **Cloudflare, Inc.** | Edge Hosting, Workers Runtime (`vinext`), Static Assets CDN, DDoS & TLS | HTTP request headers, IP address, TLS session metadata, static/SSR responses | Global Edge Network + Observability logs | Every HTTP request | Ensure Cloudflare DPA / Standard Terms verified; observability logs limited to diagnostic troubleshooting. |
| **Google Fonts (fonts.googleapis.com / gstatic)** | Typography delivery (plus bundled OG fonts in `src/app/api/og/fonts/`) | IP address & User-Agent on font CSS/WOFF2 fetch | Global CDN | Page load (can be self-hosted later to eliminate external font pings) | Consider self-hosting Google Fonts via `public/fonts` in future hardening pass for zero-third-party page load. |
| **Google Maps (www.google.com/maps/embed)** | Campus directions map on `/contact` | IP address, browser headers, map interaction telemetry | Google LLC servers | **Consent-Gated:** Loads **only after** visitor grants `externalEmbeds` consent (`ConsentMapEmbed.tsx`) | Blocked by default until explicit visitor action. |
| **Outbound Social & Campus Links** | GitHub, LinkedIn, Instagram, Discord, X, YouTube, `gcekbpatna.ac.in`, `apps.cbgcek.dev`, `forms.cbgcek.dev`, `hackverse.cbgcek.dev`, `blogs.cbgcek.dev` | Referrer / navigation upon explicit click | Destination platform policies | User click only (`Referrer-Policy: strict-origin-when-cross-origin`, `rel="noopener noreferrer"`) | Destination platforms act as independent controllers once visited. |

---

## 2. Ecosystem Vendors Required on Sibling Platforms (`apps.cbgcek.dev` & `forms.cbgcek.dev`)

*Not invoked from `d:\codes\CCW`; must maintain verified sub-processor agreements before production DPDP enforcement (May 2027):*

| Category | Likely Vendors (Confirm Against External Repos) | Compliance Checklist Required |
|---|---|---|
| **Identity / OAuth** | Google OAuth 2.0, GitHub OAuth | Request minimum scopes (`read:user`, `user:email`); avoid requesting unnecessary repo write scopes or contacts lists. |
| **Managed Database & Media Storage** | PostgreSQL / Neon / MongoDB / Cloudinary / R2 / S3 | Verify encryption at rest, automated backups with expiry schedules, region residency, and signed private URLs for non-public IDs/resumes. |
| **Transactional Email / OTP** | SMTP / Resend / Nodemailer / Gmail Workspace | Enforce SPF, DKIM, DMARC on `cbgcek.dev`; separate transactional verification/grievance mail from optional newsletters with one-click unsubscribe. |
| **Payment Aggregator (Paid Events)** | RBI-authorized Payment Aggregator (e.g., Razorpay / Cashfree / SBI ePay — **Confirm Institutional Account**) | Verify whether account sits under GCEK institutional PAN/bank or authorized student fund; verify webhooks via cryptographic HMAC signatures; **zero raw card/UPI credential storage**. |

---

## 3. Cross-Border Data Transfer Posture (DPDP Section 17 / Rule 15)

- Under the DPDP Act, 2023 (Section 16), personal data transfers outside India are permitted **unless** made to a country/territory specifically restricted by Central Government notification.
- **Action Required:** Monitor MeitY negative-list notifications prior to May 2027 and prefer India-region storage (`ap-south-1` / Mumbai) for student databases, resumes, and ID verification uploads on `apps.cbgcek.dev` / `forms.cbgcek.dev`.
