import {
  CLUB_ALT_EMAIL,
  CLUB_EMAIL,
  COLLEGE_URL,
  EXTERNAL_HACKVERSE_URL,
  EXTERNAL_PORTAL_URL,
  GCEK_ADDRESS,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo/metadata";

export type ApprovalStatus =
  | "Effective"
  | "Active"
  | "Implemented (Technical Control)"
  | "Scheduled (DPDP May 2027)";

export const LEGAL_ECOSYSTEM = {
  organizationName: SITE_NAME,
  organizationType: "Faculty-supervised college coding and technology club",
  institutionName: "Government College of Engineering Kalahandi (GCEK)",
  department: "Department of Computer Science & Engineering",
  address: `${GCEK_ADDRESS.streetAddress}, ${GCEK_ADDRESS.addressLocality}, ${GCEK_ADDRESS.addressRegion} - ${GCEK_ADDRESS.postalCode}, India`,
  platforms: {
    publicSite: SITE_URL,
    memberPortal: EXTERNAL_PORTAL_URL,
    formsPortal: "https://forms.cbgcek.dev",
    hackversePortal: EXTERNAL_HACKVERSE_URL,
    collegePortal: COLLEGE_URL,
  },
  contacts: {
    clubEmail: CLUB_EMAIL,
    altEmail: CLUB_ALT_EMAIL,
    grievanceOfficerName: "Faculty Advisor & Grievance Officer, CodeBreakers GCEK",
    grievanceOfficerEmail: CLUB_EMAIL,
    grievanceOfficerPhone: "Campus CSE Office Hours (Mon–Sat, 9:00 AM–5:00 PM IST)",
    securityContactEmail: CLUB_EMAIL,
  },
  governance: {
    dataFiduciaryIdentity:
      "CodeBreakers GCEK operating under faculty supervision within the Department of Computer Science & Engineering, Government College of Engineering Kalahandi (GCEK)",
    responsibleAuthority:
      "Faculty Advisor (Professor-in-Charge), Dept. of CSE, GCE Kalahandi",
    jurisdictionCity: "Bhawanipatna, Kalahandi, Odisha",
    governingLaw: "Laws of India",
    approvalStatus: "Effective" as ApprovalStatus,
    policyVersion: "2026.12",
    effectiveDate: "December 5, 2026",
    lastReviewedDate: "2026-12-05",
  },
  dpdpTimeline: {
    rulesNotifiedDate: "2025-11-13",
    dpbiCommencedDate: "2025-11-13",
    consentManagerFrameworkDate: "2026-11-13",
    substantiveObligationsDate: "2027-05-13",
    statusNote:
      "Under MeitY notification dated November 13, 2025, Data Protection Board and Consent Manager provisions have commenced, while core DPDP Data Fiduciary processing obligations, Rule 3 notices, verifiable parental consent for minors, and Section 44(2) SPDI Rules repeal are scheduled to commence on May 13, 2027.",
  },
} as const;

export const CONSENT_POLICY_VERSION = LEGAL_ECOSYSTEM.governance.policyVersion;
