# Cybersecurity Incident & Personal Data Breach Response SOP

Aligned with **CERT-In Directions dated April 28, 2022 (In Force)** and **DPDP Rules 2025 Rule 7 Breach Intimation Readiness (Commencing May 13, 2027)**.

---

## 1. Roles & Escalation Chain

| Role | Responsibility | Contact / Designation |
|---|---|---|
| **Incident Lead (Technical)** | Containment, Cloudflare/Workers log preservation, OAuth/secret revocation | Technical Lead / DevOps Lead (CodeBreakers GCEK) |
| **Grievance & Privacy Contact** | Initial triage, affected student communication tracking | `cse.codebreaker@gcekbpatna.ac.in` (`/legal/grievance-redressal`) |
| **Institutional Authority** | Faculty supervision, CERT-In sign-off, GCEK Administration escalation | Faculty Advisor (Professor-in-Charge) & GCEK Administration `[Pending Formal Officer Designation]` |

---

## 2. Step-by-Step Response Workflow

### Phase 1 — Detection & Triage (`0 – 1 Hour`)
1. Confirm whether the incident affects `cbgcek.dev` (public showcase/CDN), `apps.cbgcek.dev`, `forms.cbgcek.dev`, third-party cloud accounts, or campus email credentials.
2. Preserve immutable evidence immediately: export Cloudflare request/worker logs, database audit trails, OAuth login logs, and Git/deployment commit logs **before** overwriting containers or secrets.
3. Record exact UTC and IST (`+05:30`) timestamps from NTP-synchronized systems.

### Phase 2 — Containment & Eradication (`1 – 4 Hours`)
1. Revoke compromised OAuth secrets, API tokens, Wrangler deploy tokens, Cloudinary keys, and admin sessions.
2. Disable compromised admin or student lead accounts; rollback malicious commits or unauthorized Workers/DNS records.
3. Patch exploited endpoint/dependency and rotate remaining credentials before restoring service.

### Phase 3 — Statutory Reporting Assessment (`Within 6 Hours` for CERT-In)
- **CERT-In (In Force Now):** If the event constitutes a reportable cybersecurity incident under the April 28, 2022 Directions (e.g., unauthorized access to IT systems, web defacement/intrusion, compromise of sensitive data, phishing via club domain, DDoS impacting service, data breach), notify **`incident@cert-in.org.in`** within **6 hours** of noticing or being brought to notice of the incident, with institutional approval/coordination through GCEK administration.
- **DPDP Breach Reporting (Commencing May 13, 2027):** Prepare templates now to notify:
  1. Affected Data Principals (students/parents/visitors) without delay, stating nature, impact, mitigation steps, and support contact; and
  2. Data Protection Board of India (initial intimation followed within prescribed 72-hour detailed update window under Rule 7).

### Phase 4 — Post-Incident Review & Retention (`24 Hours – 7 Days`)
1. Conduct root-cause analysis and update `security-checklist.md`.
2. Preserve incident logs for at least **180 days** (CERT-In minimum) or longer if under legal/institutional review.
3. Document remediation in internal handover notes for incoming student office-bearers.
