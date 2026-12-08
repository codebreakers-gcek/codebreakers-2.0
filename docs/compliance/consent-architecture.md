# Modular Consent Architecture & Backend Blueprint

## 1. Purpose-Specific Consent Model (Implemented in `d:\codes\CCW`)

Implemented in `src/lib/consent/consentStore.ts`, `src/components/legal/ConsentBanner.tsx`, `src/components/legal/ConsentMapEmbed.tsx`, and `src/components/legal/PrivacyChoicesButton.tsx`:

| Key | Type | Default | What It Controls |
|---|---|---|---|
| `essential` | Required | `true` (locked) | Core HTTP delivery, theme selection (`cb-theme`), session hero intro flag (`cb_hero_intro_seen`), and consent state persistence (`cb_consent_v1`). |
| `privacyNoticeAck` | Explicit Opt-In | `false` | Timestamped acknowledgment of Privacy Policy (`2026.12`) and public site terms. |
| `externalEmbeds` | Explicit Opt-In | `false` | Enables third-party iframe embeds such as Google Maps on `/contact` (`ConsentMapEmbed.tsx`). Zero third-party embed requests occur prior to opt-in. |
| `mediaShowcase` | Explicit Opt-In | `false` | Records member/visitor preference for optional event media showcase communications. *(Publicly displayed showcase photos on `cbgcek.dev` rely on separately collected event/roster media releases documented in `/legal/media-consent`.)* |
| `promotionalUpdates` | Explicit Opt-In | `false` | Optional club workshop, recruitment, and HackVerse announcements where outreach lists apply on external portals. |

### UX & Dark-Pattern Safeguards Built In
- **Equal Visual Prominence:** First-layer banner renders `Essential Only` and `Accept All` at matching visual weight alongside `Customize`.
- **No Pre-Ticked Optional Toggles:** All four optional switches initialize to `false`.
- **Append-Only Local Audit Log:** Every action (`accepted_all`, `essential_only`, `custom_saved`, `withdrawn`) appends an immutable timestamped record with `policyVersion`, `channel`, and `preferences` to `cb_consent_history_v1` (capped at latest 50 entries client-side).
- **One-Click Withdrawal:** Footer `Privacy Choices` opens the modal anywhere on the site with `Withdraw All Optional` and instant unloading of active optional embeds (e.g., `/contact` map).

---

## 2. Additive Prisma Schema Blueprint for `apps.cbgcek.dev` & `forms.cbgcek.dev`

> **Important:** `d:\codes\CCW` has no database. Apply this **additive, non-destructive** schema blueprint inside the separate backend repository (`apps.cbgcek.dev` / `forms.cbgcek.dev`) after auditing its live schema:

```prisma
// Additive Compliance Models for External Backend (apps.cbgcek.dev / forms.cbgcek.dev)
// DO NOT drop or alter existing user/event tables destructively.

enum MinorStatus {
  UNKNOWN
  ADULT_SELF_DECLARED
  MINOR_REQUIRES_PARENTAL_CONSENT
  MINOR_VERIFIED_PARENT_CONSENT
}

enum GrievanceStatus {
  SUBMITTED
  ACKNOWLEDGED
  UNDER_REVIEW
  RESOLVED
  ESCALATED_TO_INSTITUTION
  CLOSED
}

model PolicyDocumentVersion {
  id            String   @id @default(cuid())
  slug          String   // e.g. "privacy-policy", "parental-consent"
  version       String   // e.g. "2026.12"
  effectiveDate DateTime
  summary       String
  contentHash   String   // SHA-256 of canonical policy text
  createdAt     DateTime @default(now())

  @@unique([slug, version])
}

model ConsentAuditEvent {
  id             String   @id @default(cuid())
  userId         String?  // Nullable for pre-login / anonymous public submission
  subjectEmail   String?
  policyVersion  String
  purposeKey     String   // "account_core" | "oauth_profile" | "media_showcase" | "event_marketing" | "parental_verification"
  granted        Boolean
  channel        String   // "web_banner" | "registration_form" | "account_settings" | "withdrawal_api"
  ipHash         String?  // Salted/truncated IP hash; avoid storing raw PII unnecessarily
  userAgent      String?
  createdAt      DateTime @default(now())

  @@index([userId, purposeKey, createdAt])
  @@index([subjectEmail, createdAt])
}

model ParentalConsentRecord {
  id                  String      @id @default(cuid())
  studentUserId       String
  status              MinorStatus @default(MINOR_REQUIRES_PARENTAL_CONSENT)
  parentName          String
  parentRelationship  String      // "Father" | "Mother" | "Legal Guardian"
  parentEmail         String
  parentPhone         String
  verificationMethod  String      // "email_otp_plus_declaration" | "signed_institutional_form" | "digilocker_pending"
  verificationRef     String?
  verifiedAt          DateTime?
  expiresAt           DateTime?   // Clear on student's 18th birthday or graduation
  withdrawnAt         DateTime?
  createdAt           DateTime    @default(now())

  @@index([studentUserId, status])
}

model GrievanceAndRightsTicket {
  id                 String          @id @default(cuid())
  referenceCode      String          @unique // Format: CB-GRV-YYYYMMDD-XXXX
  category           String          // "access" | "correction" | "erasure" | "withdraw_consent" | "media_takedown" | "minor_guardian" | "security_report"
  requesterName      String
  requesterEmail     String
  rollNumber         String?
  isMinorRelated     Boolean         @default(false)
  guardianName       String?
  guardianContact    String?
  affectedUrl        String?
  description        String
  status             GrievanceStatus @default(SUBMITTED)
  assignedOfficer    String?
  resolutionSummary  String?
  createdAt          DateTime        @default(now())
  acknowledgedAt     DateTime?
  resolvedAt         DateTime?
}
```

### API Contract Recommendations for `apps.cbgcek.dev` / `forms.cbgcek.dev`
1. `POST /api/compliance/consent` — Persist timestamped `ConsentAuditEvent` server-side upon form submission or OAuth onboarding.
2. `POST /api/compliance/grievance` — Issue verified `CB-GRV-YYYYMMDD-XXXX` tickets server-side, send automated acknowledgement email, and route to Faculty Advisor + Student Grievance Coordinator.
3. `POST /api/compliance/erasure` — Execute cascading erasure or institutional archival hold checks (prevent deletion while statutory financial/certificate audit locks remain valid, and document exact lock reason to requester).
4. `POST /api/compliance/parental-verify` — Issue parent OTP / upload faculty-verified guardian form prior to enabling profile visibility or paid event checkout for students `<18`.
