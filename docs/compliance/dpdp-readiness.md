# DPDP Act 2023 & DPDP Rules 2025 Phased Readiness Roadmap

**Prepared:** December 5, 2026  
**Key Official Milestone Reference:** MeitY Notifications G.S.R. (November 13–14, 2025)

---

## 1. Timeline Accuracy Rule

Compliance documentation and engineering roadmaps distinguish clearly between active law today (December 2026) and future DPDP operational commencement:

1. **Phase 1 — November 13, 2025 (Commenced):** Rules 1, 2, and 17–21 establishing the Data Protection Board of India (DPBI) governance structure.
2. **Phase 2 — November 13, 2026 (Commenced):** Rule 4 & First Schedule provisions governing **Consent Managers** registration and technical interoperability standards.
3. **Phase 3 — May 13, 2027 (Scheduled Full Substantive Enforcement):**
   - Rule 3 (Standalone Clear & Itemized Consent Notice)
   - Section 6 & Rule 4/5 (Specific consent, ease of withdrawal equivalent to giving consent)
   - Section 9 & Rules 10–11 (Verifiable Parental Consent for `<18` and guardian verification; exemptions boundary)
   - Rule 6 (Mandatory Reasonable Security Safeguards)
   - Rule 7 (Personal Data Breach intimation to DPBI & affected individuals)
   - Rule 13 (Data Principal Rights: access, correction, updating, erasure, nomination)
   - Section 44(2) (Repeal of IT Act Section 43A & SPDI Rules 2011)

---

## 2. Ecosystem Readiness Matrix

| Compliance Capability | Status in `d:\codes\CCW` (`cbgcek.dev`) | Status Needed in `apps.cbgcek.dev` & `forms.cbgcek.dev` | Target Completion |
|---|---|---|---|
| **Itemized Privacy & Legal Notice** | **Implemented** (`/privacy`, `/legal/privacy-policy`, versioned `2026.12`) | Embed versioned Rule 3 notice above every form & OAuth login screen | Q1 2027 (Ahead of May 13, 2027) |
| **Granular Opt-In Consent & Withdrawal** | **Implemented** (`consentStore.ts`, `ConsentBanner.tsx`, `ConsentMapEmbed.tsx`) | Sync server-side `ConsentAuditEvent` + user settings withdrawal toggle | Q1 2027 |
| **Grievance & Rights Redressal** | **Implemented Client Intake** (`GrievanceIntake.tsx` -> `CB-GRV-*` ref + `mailto:`/export) | Connect backend `POST /api/compliance/grievance` + SLA tracker + Faculty Officer inbox | Q1 2027 |
| **Minor (`<18`) Verifiable Parental Consent** | **Policy & Intake Flag Implemented** (`/legal/parental-consent`) | Enforce DOB/age-band gate + parent OTP / signed guardian verification | Q1 2027 |
| **Reasonable Security Safeguards & Breach SOP** | **Security Headers & Static-Only Exposure Verified** | MFA, RBAC audit, signed uploads, 180-day NTP logs, CERT-In 6-hr runbook | **Immediate / Active** (IT Act Sec 43A + CERT-In in force now) |
| **English + Schedule VIII Language Readiness** | **English Implemented** (Architecture supports localization) | Plan Odia / Hindi plain-language summary notice option per DPDP Sec. 5(3) | Prior to May 13, 2027 |
| **Institutional Officer Sign-Off** | **Marked Pending Institutional Approval** | Formal GCEK Principal / Faculty Advisor appointment & financial governance sign-off | Pre-Production Sign-Off |
