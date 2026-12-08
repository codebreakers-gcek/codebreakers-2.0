# Data Retention, Archival & Erasure Schedule

Aligned with purpose limitation and storage limitation principles (detailed publicly at `/legal/data-retention-policy` and `/legal/data-deletion-policy`).

---

## 1. Category-by-Category Retention Matrix

| Data Category | Platform | Active Retention Window | Post-Expiry Action | Legal Exception / Hold |
|---|---|---|---|---|
| **Public Site Functional Consent Cookie & Local History (`cb_consent_v1`, `cb_consent_history_v1`)** | `cbgcek.dev` | Cookie max-age `180 days`; client storage user-controlled | Auto-expires / instant browser clear or `Withdraw All Optional` | None |
| **Security, Firewall & Edge Logs** | Cloudflare / Backend Hosts | Minimum **180 days** | Purge after 180–365 days unless linked to active incident | Mandatory **CERT-In Directions (2022)** 180-day ICT log retention |
| **Inactive Member Accounts** | `apps.cbgcek.dev` | Active enrollment + up to **12 months** inactivity warning notice | Anonymize or delete profile unless converted to Alumni consent | Alumni directory listing only with affirmative alumni opt-in |
| **Temporary Recruitment / Event Draft Forms** | `forms.cbgcek.dev` | Event cycle + **6 months** | Purge draft / non-selected applicant resumes & uploads | None |
| **Verified Hackathon Certificates & Merit Records** | `apps.cbgcek.dev` / GCEK Records | Institutional archival verification period | Retain minimal name, event title, year, certificate ID; purge auxiliary phone/upload fields | Legitimate institutional academic credential verification |
| **Event Payment Ledgers & Receipts** | External Payment Portal / GCEK Accounts | **8 financial years** (statutory tax/audit norm — confirm with GCEK Accounts Officer) | Archive offline securely / purge redundant metadata | **Income Tax / GST / Government Institutional Audit Rules** supersede user deletion requests for billing ledgers |
| **Grievance & Data Rights Tickets (`CB-GRV-*`)** | External Backend + Grievance Mail | **3 years** post resolution (or DPDP compliance audit baseline) | Redact unnecessary attachments; keep status audit proof | Legal defence & regulatory accountability |
| **Public Showcase Photos & Roster Entries** | `cbgcek.dev` | Duration of active showcase consent or tenure | Remove from active site & clear CDN cache on validated withdrawal/graduation opt-out | Historical institutional records retain only non-objectionable group archival material if legally permitted |

---

## 2. Erasure Execution Rules

1. **Public Showcase (`d:\codes\CCW`):** Removal requires updating the relevant static data array (`src/data/*`), deleting unused asset files from `public/images/`, redeploying via `vinext-cloudflare deploy`, and purging Cloudflare edge cache.
2. **External Platforms (`apps.cbgcek.dev` & `forms.cbgcek.dev`):** Implement soft-delete + 14–30 day safety verification window -> hard erasure of non-exempt PII -> anonymize foreign-key references in attendance counts while retaining statutory payment/certificate exceptions with written notice to requester.
3. **Consent Audit Trail:** Even after erasing a student profile, retain minimal non-identifying or proof-of-withdrawal log entries needed solely to demonstrate legal compliance.
