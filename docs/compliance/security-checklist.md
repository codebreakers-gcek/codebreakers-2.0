# Security & Reasonable Security Practices Checklist

Aligns `d:\codes\CCW` (`cbgcek.dev`) and external sibling platforms (`apps.cbgcek.dev`, `forms.cbgcek.dev`) with IT Act Sec. 43A / SPDI Rules 2011 (active through May 12, 2027) and DPDP Rules 2025 Rule 6 Reasonable Security Safeguards (commencing May 13, 2027).

---

## 1. Public Website Controls (`d:\codes\CCW` — Implemented / Verified)

- [x] **No Client Secrets or Database Credentials:** Zero `.env` database URIs, OAuth client secrets, or payment keys in `d:\codes\CCW`.
- [x] **HTTP Security Headers (`next.config.mjs`):** Configured `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy: same-origin-allow-popups`.
- [x] **Third-Party Script & Embed Isolation:** Zero ad trackers; `/contact` Google Maps embed is strictly deferred until `externalEmbeds` consent is granted (`ConsentMapEmbed.tsx`).
- [x] **Safe External Link Attributes:** External platform and social links use `rel="noopener noreferrer"`.
- [x] **OG Endpoint Bound Safety:** `/api/og` reads bundled static `.ttf` fonts only; no unvalidated user SQL/filesystem traversal.
- [ ] **Recommended Next-Phase CSP Hardening:** Add strict `Content-Security-Policy` once Google Fonts are optionally self-hosted and inline theme initialization uses nonce/hash injection compatible with `vinext`.
- [x] **Security Vulnerability Reporting Channel:** Published `/legal/security-policy` + grievance intake route for responsible disclosure.

---

## 2. External Backend & Infrastructure Controls (`apps.cbgcek.dev` & `forms.cbgcek.dev` — Required Verification)

- [ ] **HTTPS / TLS Enforcement & HSTS:** Enforce TLS 1.2+/1.3 across all `*.cbgcek.dev` subdomains with HSTS (`max-age=31536000; includeSubDomains`).
- [ ] **Authentication & Session Hardening:**
  - Verify OAuth `state` + PKCE parameters and strict redirect URI allowlists.
  - Enforce `HttpOnly`, `Secure`, `SameSite=Lax` cookies; short-lived access tokens + rotated refresh tokens.
  - Enforce **MFA** for Faculty Advisor, Secretary, Treasurer, and Admin roles.
- [ ] **Role-Based Access Control (RBAC) & Separation of Duties:**
  - Server-side authorization checks on every admin/faculty API route (never rely solely on UI role guards).
  - Restrict bulk CSV exports of student roll numbers/phones to approved club leads + Faculty Advisor audit trail.
- [ ] **Input Validation, Rate Limiting & Upload Security:**
  - Schema-validate all form/registration payloads (Zod/Valibot); enforce strict MIME type + byte-size allowlists + malware scanning on resume/photo uploads.
  - Store sensitive attachments (e.g., guardian consent IDs) in **private signed buckets**, never public static URLs.
  - Apply Cloudflare / API rate limiting on login, OTP, form submission, and grievance endpoints.
- [ ] **Webhook & Payment Security:**
  - Verify HMAC signatures and idempotency keys on Payment Aggregator webhooks; validate amounts server-side.
- [ ] **Encryption, Backups & Secret Hygiene:**
  - Encrypt databases and backups at rest; automate tested backup restoration drills; rotate API secrets upon student lead graduation/handover.
- [ ] **NTP Time Sync & 180-Day Tamper-Resistant Logs (CERT-In):** Maintain synchronized UTC/IST timestamps (`+05:30`) and retain authentication, admin access, and security logs for at least **180 days**.
