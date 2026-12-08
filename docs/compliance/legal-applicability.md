# India-Specific Legal Applicability & Statutory Timeline Matrix

> **Disclaimer:** This document is a technical compliance engineering guide for CodeBreakers GCEK and Government College of Engineering Kalahandi (GCEK). It does not constitute formal legal advice or create a lawyer-client relationship. Institutional legal counsel / GCEK administration must review and approve final Data Fiduciary designation and officer appointments.

---

## 1. Phased Commencement Timeline (Verified as of December 2026)

| Statute / Instrument | Current Status (Dec 2026) | Scheduled / Key Milestone | Operational Impact on CodeBreakers GCEK |
|---|---|---|---|
| **Information Technology Act, 2000 (incl. Sec. 43A, 66C, 66E, 69B, 72A)** | **In Force** | Continues alongside DPDP transition; Section 43A repeal takes effect May 13, 2027 | Governs computer offences, unauthorized access, and current body-corporate security practice duties until May 13, 2027. |
| **IT (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (SPDI Rules)** | **In Force** | Scheduled repeal under DPDP Sec. 44(2) on May 13, 2027 | Applies where sensitive data (e.g., passwords, financial instrument details if handled directly) is collected by an Indian entity before May 13, 2027. Maintain ISO/IEC 27001-aligned practices and clear privacy notice. |
| **DPDP Act, 2023 & DPDP Rules, 2025 (MeitY Notifications dated Nov 13–14, 2025)** | **Phased Commencement Active** | - **Nov 13, 2025:** Rules 1, 2, 17–21 (Data Protection Board of India framework) commenced.<br>- **Nov 13, 2026:** Rule 4 (Consent Manager registration framework) commenced.<br>- **May 13, 2027:** Core substantive provisions commence (Rule 3 Notice, Data Principal Rights, Verifiable Parental Consent for `<18`, Security Safeguards, Breach Notification to DPBI & affected individuals, Consent Withdrawal, SPDI repeal). | **Do not describe May 2027 penalties/provisions as currently enforceable in Dec 2026.** Implement technical readiness now across notice, consent versioning, minor gating, grievance workflow, and deletion workflows ahead of May 13, 2027. |
| **CERT-In Directions dated April 28, 2022 (No. 20(3)/2022-CERT-In)** | **In Force** | Active (effective 2022) | **6-hour reporting window** for specified cybersecurity incidents to `incident@cert-in.org.in`; NTP time synchronization across servers; **180-day ICT log retention** in India / retrievable format; KYC/log obligations where virtual/cloud infrastructure rules apply. |
| **IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021** | **Conditional** | Active | **Do not assume the club is an intermediary.** Public showcase site `cbgcek.dev` publishes curated club content (editorial model). If `apps.cbgcek.dev` or `blogs.cbgcek.dev` hosts third-party user-generated posts/projects/comments, assess whether club acts as publisher or intermediary under Rule 3 due diligence. |
| **Indian Contract Act, 1872 & Indian Majority Act, 1875** | **In Force** | Active (Age of majority: 18 years; 21 where guardian appointed by court) | Contracts with minors (`<18`) are void *ab initio* (*Mohori Bibee* principle). Paid event tickets, hackathon prizes, or binding club agreements for first-year students aged 17 must require parent/guardian consent/execution on external registration/payment flows. |
| **Copyright Act, 1957 & Trade Marks Act, 1999** | **In Force** | Active | Protects open-source/student hackathon code submissions (retain author copyright + define fair showcase license), club/college marks (`CodeBreakers`, `HackVerse`, `GCEK` logo), and third-party media credits/takedown process. |
| **Consumer Protection Act, 2019 & E-Commerce Rules, 2020** | **Conditional** | Active where paid tickets/merchandise occur | Applies when external event portals collect participation fees or sell tickets: clear display of fee totals, GST (if applicable), refund/cancellation rules, organizer identity, and grievance contact before checkout. |
| **Payment & Settlement Systems Act, 2007 / RBI Directions & GST Rules** | **Conditional** | Active for paid events | `cbgcek.dev` collects **no payments**. Any paid event checkout on `apps.cbgcek.dev` / `forms.cbgcek.dev` must route strictly through RBI-authorized Payment Aggregators without storing raw card/UPI credentials, and verify GCEK institutional accounting/GST registration thresholds before collecting fees. |

---

## 2. Educational Institution Nuance (Minors `<18`)

- Many incoming first-year B.Tech students in India are **17 years old**.
- **Rule Check:** Educational institution exemptions under DPDP (Section 9(5) / Rule 11 & Fourth Schedule) are narrow and tied to specific educational activities, tracking/monitoring safety exceptions, or statutory functions—**they do not blanket-exempt extra-curricular club marketing, public social-media promotion, commercial sponsorships, or optional event showcases**.
- **Design Posture:** Treat every user under 18 as requiring verifiable parent/guardian consent workflows on `apps.cbgcek.dev` / `forms.cbgcek.dev` prior to creating accounts, collecting photos for public display, or charging paid event fees, pending GCEK legal verification of any narrower institutional scope.

---

## 3. Primary Official Legal References Register

| Reference | Issuing Authority | Official Citation / Domain |
|---|---|---|
| Digital Personal Data Protection Act, 2023 (No. 22 of 2023) | Ministry of Law and Justice / MeitY | `indiacode.nic.in` / `meity.gov.in` |
| Digital Personal Data Protection Rules, 2025 (G.S.R. Notification dated Nov 13–14, 2025) | MeitY, Government of India | `meity.gov.in` / `egazette.gov.in` |
| Information Technology Act, 2000 & IT (Reasonable Security Practices & SPDI) Rules, 2011 | MeitY, Government of India | `indiacode.nic.in` / `meity.gov.in` |
| Directions under Section 70B(6) of the IT Act, 2000 (April 28, 2022) | CERT-In, MeitY | `cert-in.org.in` |
| IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 | MeitY & MIB | `meity.gov.in` |
| Indian Contract Act, 1872 & Indian Majority Act, 1875 | Legislative Department, Ministry of Law & Justice | `indiacode.nic.in` |
| Copyright Act, 1957 & Trade Marks Act, 1999 | DPIIT, Ministry of Commerce & Industry | `indiacode.nic.in` / `ipindia.gov.in` |
| Consumer Protection Act, 2019 & E-Commerce Rules, 2020 | Ministry of Consumer Affairs | `consumeraffairs.nic.in` |
| Payment and Settlement Systems Act, 2007 & RBI Payment Aggregator Guidelines | Reserve Bank of India (RBI) | `rbi.org.in` |
| Central Goods and Services Tax Act, 2017 / Institutional Exemptions | CBIC, Ministry of Finance | `cbic.gov.in` |
