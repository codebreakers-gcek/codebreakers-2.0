# Pre-Production Deployment & Institutional Sign-Off Checklist

## 1. Technical Deployment Gate (`d:\codes\CCW` — `cbgcek.dev`)

- [x] `LEGAL_DOCUMENTS` (17 policies) + `/legal` directory + `/legal/[slug]` static generation verified.
- [x] Canonical `/privacy` and `/terms` preserved and wired to shared `<LegalDocumentView />`.
- [x] `<ConsentBanner />` and `<PreferencesModal />` mounted globally in `Providers.tsx` with equal-weight choices (`Essential Only`, `Customize`, `Accept All`) and zero pre-ticked optional toggles.
- [x] Third-party `/contact` Google Maps iframe strictly gated behind `ConsentMapEmbed` (`externalEmbeds` opt-in).
- [x] Footer and Atlas catalog (`src/lib/atlas/catalog.ts`) expose all legal pages and `Privacy Choices`.
- [x] Sitemap (`src/app/sitemap.ts`) exports `/legal` and all 17 `/legal/*` paths.
- [x] Baseline security headers configured in `next.config.mjs`.
- [x] Clean `pnpm lint`, `pnpm typecheck`, `pnpm build:vinext`, and `wrangler deploy --dry-run` verification (see verification command results in final report).

---

## 2. Pending Institutional Approvals (Must Be Confirmed Before Treating Draft Policies as Final GCEK Policy)

The following items are **explicitly marked `[Pending Institutional Approval]`** in `src/data/legal/legalConfig.ts` and policy documents—do **not** replace placeholders with fabricated names or numbers:

1. **Formal Data Fiduciary Attribution:** Written confirmation from the Principal / Registrar / CSE Department of Government College of Engineering Kalahandi confirming whether **GCEK** (as the parent public engineering institution) is the primary Data Fiduciary for club operations, and defining faculty oversight boundaries.
2. **Appointed Grievance Officer / Nodal Privacy Officer:** Official name, designation (Faculty Advisor / Professor-in-Charge or Institutional Officer), institutional email, and official GCEK campus phone extension.
3. **Institutional Email Routing & Shared Mailbox Access:** Verify that `cse.codebreaker@gcekbpatna.ac.in` and `codebreakersgcekalahandi@gmail.com` have faculty-supervised access so student officer graduations never orphan grievance tickets.
4. **Student Roster & Photo Audit:** Confirm documented consent/permission records exist for every currently published portrait, alumni entry, faculty quote, and campus photograph in `public/images/` and `src/data/`.
5. **Minor (`<18`) Club Participation Protocol:** Faculty Advisor sign-off on standard parental/guardian permission template for first-year minors attending HackVerse or external workshops.
6. **Paid Event Financial Governance:** Confirm with GCEK Accounts whether any paid hackathon fees route exclusively through official GCEK / institutional accounts, verify GST exemption/registration status, and prohibit personal student UPI accounts for club revenue.

---

## 3. Outstanding Questions Requiring Legal / Institutional Confirmation

1. Does GCEK qualify for specific **Section 9(5) / Fourth Schedule educational exemptions** under the DPDP Rules 2025 for internal technical training, and what exact boundary separates curriculum/departmental activity from public club showcase?
2. Which external repositories host `apps.cbgcek.dev` and `forms.cbgcek.dev`, and do those backends enforce OAuth minimal scopes, verifiable `<18` parental consent, and server-side DPDP Rule 3 itemized notices?
3. Will GCEK authorize a centralized grievance ticketing backend on `apps.cbgcek.dev` (`POST /api/compliance/grievance`) so public `/legal/grievance-redressal` submissions store server-side DB tickets automatically instead of generating `mailto:` / JSON export packages?
