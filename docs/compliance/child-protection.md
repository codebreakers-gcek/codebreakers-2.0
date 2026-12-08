# Child & Minor Protection Policy Implementation (`<18` Students)

**Applicable Framework:**
- Indian Contract Act, 1872 (Section 11) & Indian Majority Act, 1875 (Age of majority: 18 years)
- Digital Personal Data Protection Act, 2023 (Section 9) & DPDP Rules, 2025 (Rule 10 & Rule 11, Fourth Schedule) — *Substantive DPDP parental consent duties commence May 13, 2027*

---

## 1. Realistic Campus Context at GCEK

First-year undergraduate engineering entrants in Odisha/India frequently include **17-year-old students** during initial semesters, hackathons, workshops, or pre-college outreach programs.

### Critical Legal Guardrails Applied
1. **No Blanket Educational Exemption Assumption:** Section 9(5) / Fourth Schedule exceptions apply strictly to specifically notified educational institutions and limited safety/educational processing — they must **not** be assumed to exempt extracurricular club newsletters, public portrait reels, external hackathon sponsorships, or behavioral analytics.
2. **Contractual Capacity for Paid Events & Waivers:** Because contracts with minors under 18 are void under the Indian Contract Act, 1872, any fee-bearing hackathon ticket, paid merchandise order, hardware checkout, or liability waiver involving a `<18` student must involve **parent/legal guardian authorization**.
3. **Zero Behavioral Tracking & Targeted Ads:** Neither `cbgcek.dev` nor `apps.cbgcek.dev` may run third-party ad pixels, cross-site profiling, or behavioral advertising against any user, especially minors.

---

## 2. Technical Controls Implemented & Required

### A. Implemented on Public Site (`d:\codes\CCW`)
- Published dedicated plain-language policy at `/legal/parental-consent`.
- `<ConsentBanner />` and `<PreferencesModal />` enforce strict opt-in defaults (`false`) and surface a clear **Under-18 Notice** alerting minors that guardian involvement is required before registering accounts, joining paid events, or uploading media on external portals.
- `<GrievanceIntake />` (`/legal/grievance-redressal` & `/legal/data-deletion-policy`) includes a dedicated `"Minor / Guardian Request"` toggle revealing parent/guardian contact fields (`guardianName`, `guardianEmail`) for minor consent withdrawal or photo takedown requests.

### B. Required Controls on External Portals (`apps.cbgcek.dev` & `forms.cbgcek.dev`)

| Control | Implementation Specification |
|---|---|
| **Age Gate at Onboarding** | Collect Date of Birth or an explicit age-band verification (`18 or older` vs `Under 18`) prior to creating member profiles or accepting event forms. |
| **Account Hold Until Verifiable Parental Consent (VPC)** | If `<18`, store `MinorStatus = MINOR_REQUIRES_PARENTAL_CONSENT`. Block public profile listing, photo showcase tags, and paid checkout until parent/guardian verification completes. |
| **Verifiable Guardian Mechanisms** | Support: (1) Verified parent email/SMS OTP + institutional admission/guardian record cross-check by GCEK Faculty Advisor, or (2) Signed physical/PDF Institutional Guardian Consent Form verified in person by GCEK CSE department, plus readiness for DigiLocker / Virtual Token verification flows post-May 2027. |
| **Media & Hackathon Waiver Sign-Off** | Require explicit separate guardian tickbox for publishing event photos/videos of `<18` participants and for physical 24-hour overnight campus hackathon attendance (e.g., HackVerse). |
| **18th-Birthday Transition** | Once a verified student turns 18, prompt them to confirm/renew consent directly as an adult Data Principal and retire guardian restriction flags. |
