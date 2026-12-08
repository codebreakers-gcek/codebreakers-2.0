import { LEGAL_ECOSYSTEM } from "./legalConfig";
import type { LegalDocument } from "./legalTypes";

const SHARED_META = {
  version: LEGAL_ECOSYSTEM.governance.policyVersion,
  effectiveDate: LEGAL_ECOSYSTEM.governance.effectiveDate,
  lastUpdated: LEGAL_ECOSYSTEM.governance.lastReviewedDate,
  approvalStatus: LEGAL_ECOSYSTEM.governance.approvalStatus,
  responsibleAuthority: LEGAL_ECOSYSTEM.governance.responsibleAuthority,
  contactEmail: LEGAL_ECOSYSTEM.contacts.clubEmail,
};

export const OPERATIONS_LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    slug: "event-terms",
    title: "Event Participation Terms & Competition Rules",
    shortTitle: "Event Terms",
    category: "Events & Payments",
    description:
      "Eligibility, registration rules, plagiarism bans, prize disbursements, and reimbursement rules for HackVerse, 9-Lock Challenges, CodeCHEF, and Ideathons.",
    ...SHARED_META,
    applicableScope:
      "Participants in HackVerse'26, 9-Lock Challenges, CodeCHEF GCEK, Ideathon, Tech Talks & Workshops",
    statutoryReferences: [
      "Indian Contract Act, 1872 & Indian Majority Act, 1875",
      "Copyright Act, 1957",
      "Consumer Protection Act, 2019 (where registration fees apply)",
    ],
    reviewNotes: [
      "Inter-college hackathon disbursements and faculty-approved reimbursements follow standard GCEK financial oversight.",
    ],
    sections: [
      {
        id: "eligibility-conduct",
        heading: "1. Registration & Original Work Rules",
        paragraphs: [
          "Participants must register using accurate student details on the authorized event portal (`hackverse.cbgcek.dev` or `forms.cbgcek.dev`). Participants below 18 years require parental/guardian authorization where applicable.",
          "All hackathon code, models, and pitches must represent original team work produced within the event rules. Plagiarism results in immediate disqualification and record logging.",
        ],
      },
      {
        id: "fees-reimbursements",
        heading: "2. Techfest Events vs Internal Contributions",
        paragraphs: [
          "Per existing CodeBreakers policy: official techfest hackathons and ideathons organized by CodeBreakers carry free registration for permanent club members. Internal workshops or external team reimbursements follow club Treasurer vouchers backed by valid receipts and prior Secretary/PIC approval.",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized uniform event participation terms across flagship tracks.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: [
      "refund-and-cancellation",
      "copyright-policy",
      "parental-consent",
      "media-consent",
    ],
  },
  {
    slug: "refund-and-cancellation",
    title: "Payment Disclosure, Refund & Cancellation Policy",
    shortTitle: "Refund & Cancellation",
    category: "Events & Payments",
    description:
      "Authorized payment channels, GST review disclosures, duplicate-charge reversal, and event fee refund handling.",
    ...SHARED_META,
    applicableScope:
      "Any paid hackathon registration, workshop ticket, or club fee handled via authorized external portals",
    statutoryReferences: [
      "Payment and Settlement Systems Act, 2007 & RBI Payment Aggregator Directions",
      "Consumer Protection Act, 2019",
      "Central / Odisha Goods and Services Tax (GST) Laws (as applicable)",
    ],
    reviewNotes: [
      "Any collected event fees route strictly through institutionally authorized accounts — never personal bank or UPI accounts.",
      "GST applicability and accounting classification follow official GCEK Accounts Office instructions.",
    ],
    sections: [
      {
        id: "no-payment-processing-on-public-site",
        heading: "1. Authorized Collection Channels & Credential Safety",
        paragraphs: [
          "This public showcase site (cbgcek.dev) NEVER collects payment credentials or processes checkout transactions. Whenever an optional paid event occurs on an authorized event portal, payments must route exclusively through an RBI-authorized payment gateway connected to an institutionally approved collection account.",
          "CodeBreakers platforms never collect or store full debit/credit card numbers, CVV codes, net-banking passwords, or UPI PINs.",
        ],
      },
      {
        id: "duplicate-failed-refunds",
        heading: "2. Duplicate Payments, Failed Debits & Cancellation Refunds",
        paragraphs: [
          "In case of a duplicate debit, failed gateway callback after account debit, or official cancellation of a paid event by organizers, participants may submit a 'Payment dispute' via our Grievance Redressal intake attaching only the gateway transaction reference ID and date (never card numbers or PINs).",
        ],
      },
      {
        id: "gst-disclosure",
        heading: "3. Accounting & GST Classification Notice",
        paragraphs: [
          "Exact fee display, receipt issuance, GST applicability, and statutory reconciliation timelines are subject to official instructions from the GCEK Accounts Office and club Treasurer oversight.",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized payment credential safety, refund handling, and accounting disclosures.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["event-terms", "grievance-redressal", "third-party-services"],
  },
  {
    slug: "security-policy",
    title: "Security Safeguards & Responsible Disclosure Policy",
    shortTitle: "Security Policy",
    category: "Security & Operations",
    description:
      "Technical controls on Cloudflare Workers, responsible vulnerability disclosure, and CERT-In Directions 2022 readiness assessment.",
    ...SHARED_META,
    applicableScope:
      "Public edge site (cbgcek.dev) and security governance guidelines for external portals (apps.cbgcek.dev / forms.cbgcek.dev)",
    statutoryReferences: [
      "Information Technology Act, 2000 (Section 43A & Section 70B)",
      "CERT-In Directions, 2022 (No. 20(3)/2022-CERT-In — 6-hour specified incident assessment & 180-day Indian log retention)",
      "Digital Personal Data Protection Act, 2023 (Section 8(5) Reasonable Security Safeguards — scheduled May 13, 2027)",
    ],
    reviewNotes: [
      "Security vulnerability reports and cyber incidents escalate immediately to CSE Faculty supervision and GCEK IT administration.",
    ],
    sections: [
      {
        id: "technical-safeguards",
        heading: "1. Edge & Application Security Controls",
        paragraphs: [
          "The public cbgcek.dev site deploys as pre-rendered static edge assets and minimal Worker handlers on Cloudflare Workers (`vinext` + Wrangler), eliminating attack surface associated with public databases, legacy upload directories, or server-side login forms on this origin.",
          "Input sanitization is enforced on dynamic OpenGraph parameter handling (`src/app/api/og/route.tsx`), JSON-LD serialization escapes `<` safely (`safeJsonLd`), and Cloudflare Workers observability logs/traces remain enabled.",
        ],
      },
      {
        id: "cert-in-readiness",
        heading: "2. Incident Response & CERT-In Directions, 2022",
        paragraphs: [
          "Under CERT-In Directions dated April 28, 2022, covered entities must evaluate specified cyber incidents (such as unauthorized system access, data leaks, or defacement) for reporting to CERT-In within 6 hours of noticing and retain ICT logs securely for 180 rolling days in Indian jurisdiction.",
          "Direct institutional reporting and GCEK IT-cell escalation follow our Incident Response SOP under Faculty Advisor supervision.",
        ],
      },
      {
        id: "responsible-disclosure",
        heading: "3. Responsible Vulnerability Reporting",
        paragraphs: [
          `If you discover a security vulnerability in cbgcek.dev, apps.cbgcek.dev, or forms.cbgcek.dev, do not exfiltrate or alter data. Report findings privately to ${LEGAL_ECOSYSTEM.contacts.securityContactEmail} or select 'Security incident' in Grievance Redressal.`,
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized Cloudflare Workers security safeguards and CERT-In Directions 2022 policy.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["third-party-services", "privacy-policy", "grievance-redressal"],
  },
  {
    slug: "accessibility-statement",
    title: "Digital Accessibility Statement (WCAG 2.2 AA)",
    shortTitle: "Accessibility Statement",
    category: "Security & Operations",
    description:
      "Accessibility commitments targeting WCAG 2.2 Level AA, keyboard navigation, reduced-motion support, and accessibility feedback.",
    ...SHARED_META,
    applicableScope: "Public website (cbgcek.dev)",
    statutoryReferences: [
      "WCAG 2.2 Level AA Guidelines (W3C)",
      "Rights of Persons with Disabilities Act, 2016 (India, digital accessibility standards awareness)",
    ],
    reviewNotes: [
      "Ongoing manual screen-reader and color-contrast verification should follow major visual updates.",
    ],
    sections: [
      {
        id: "accessibility-measures",
        heading: "1. Built-In Accessibility Controls",
        paragraphs: [
          "cbgcek.dev is engineered targeting WCAG 2.2 AA principles across both Dark and Light color themes:",
        ],
        bullets: [
          "Full keyboard navigation across floating desktop mega-menus, mobile drawer accordions, consent dialog controls, and Escape-key dismissal.",
          "Consistent `:focus-visible` focus rings across interactive controls, semantic landmarks (`nav`, `main`, `footer`, `article`), and high-contrast cyan/cobalt tokens.",
          "Automatic `prefers-reduced-motion` support across CSS animations, Lenis smooth scroll (`respectReducedMotion: true`), and WebGL backgrounds (`GradientASCII` & `Grainient`).",
          "Print-ready stylesheet rules on all legal policy documents.",
        ],
      },
      {
        id: "feedback",
        heading: "2. Reporting Accessibility Barriers",
        paragraphs: [
          `If you encounter an accessibility barrier on any page or legal form, email ${LEGAL_ECOSYSTEM.contacts.clubEmail} or submit a General complaint with the page URL and assistive technology used.`,
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized accessibility statement documenting WCAG 2.2 AA implementation.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["legal-notice", "grievance-redressal"],
  },
  {
    slug: "third-party-services",
    title: "Third-Party Services & Vendor Register",
    shortTitle: "Third-Party Services",
    category: "Security & Operations",
    description:
      "Verified inventory distinguishing services actually active in cbgcek.dev from external services used on apps.cbgcek.dev and forms.cbgcek.dev.",
    ...SHARED_META,
    applicableScope: "CodeBreakers GCEK Ecosystem Vendors",
    statutoryReferences: [
      "Digital Personal Data Protection Act, 2023 (Section 8(2) Data Processors — scheduled May 13, 2027)",
      "IT (SPDI) Rules, 2011 Rule 6 & Rule 7 (Disclosure & Transfer)",
    ],
    reviewNotes: [
      "Vendor sub-processors remain scoped to minimal purpose-bound data flows; Data Processing Agreements (DPAs) and region settings are reviewed periodically.",
    ],
    sections: [
      {
        id: "verified-cbgcek-vendors",
        heading: "1. Verified Services Active on Public Website (cbgcek.dev)",
        paragraphs: [
          "Code repository inspection confirms only the following third-party infrastructure operates on cbgcek.dev:",
        ],
        bullets: [
          "Cloudflare Workers & Cloudflare Images (Edge CDN, static asset delivery, and Worker routing — Global Anycast network).",
          "Cloudinary (`res.cloudinary.com`, Event/Gallery & Member showcase image delivery — public CDN URLs).",
          "Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com` — Handjet, Hanken Grotesk, JetBrains Mono font delivery).",
          "Google Maps Embed (`google.com/maps/embed` on Contact page — loads only when optional `externalEmbeds` consent is enabled by user).",
        ],
      },
      {
        id: "external-ecosystem-vendors",
        heading: "2. External Ecosystem Services (apps.cbgcek.dev / forms.cbgcek.dev)",
        paragraphs: [
          "External applications operated for CodeBreakers member portals, login, and forms (`apps.cbgcek.dev`, `forms.cbgcek.dev`, `hackverse.cbgcek.dev`) are separate deployments and may connect to:",
        ],
        bullets: [
          "Google OAuth & GitHub OAuth (authentication only on external member portal; verified unbundled from cbgcek.dev).",
          "Database, email delivery, hosting, or payment gateway providers (e.g., PostgreSQL/Neon, Vercel, Resend, or RBI-authorized payment gateway — exact production vendor credentials and regions verified independently in those repositories).",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized register separating cbgcek.dev processors from external apps.cbgcek.dev and forms.cbgcek.dev vendors.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["privacy-policy", "cookie-policy", "security-policy"],
  },
];
