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

export const CORE_LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    shortTitle: "Privacy Policy",
    category: "Core Notices",
    description:
      "How CodeBreakers GCEK handles information across the public website, member portal, and forms platform under Indian privacy law.",
    ...SHARED_META,
    applicableScope:
      "Public website (cbgcek.dev) and informational scope for Member Platform (apps.cbgcek.dev) and Forms Platform (forms.cbgcek.dev)",
    statutoryReferences: [
      "Information Technology Act, 2000 (Section 43A, active until May 13, 2027)",
      "IT (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011",
      "Digital Personal Data Protection Act, 2023 & DPDP Rules, 2025 (DPBI active Nov 13, 2025; core processing obligations & Rule 3 notices scheduled May 13, 2027)",
    ],
    reviewNotes: [
      "CodeBreakers GCEK operates under Faculty Advisor oversight within the Department of Computer Science & Engineering, GCE Kalahandi.",
      "Grievances, correction requests, and institutional escalation may be directed to cse.codebreaker@gcekbpatna.ac.in.",
      "Full DPDP Rules, 2025 Rule 3 notice and verifiable parental consent provisions apply from May 13, 2027; consent and minor-protection controls are active now ahead of full commencement.",
    ],
    sections: [
      {
        id: "institution-fiduciary",
        heading: "1. Responsible Institution & Data Fiduciary Identification",
        paragraphs: [
          "CodeBreakers GCEK operates as a faculty-supervised technical club within the Department of Computer Science & Engineering at Government College of Engineering Kalahandi (GCEK), Bhawanipatna, Odisha, India.",
          `Governance Entity: ${LEGAL_ECOSYSTEM.governance.dataFiduciaryIdentity}. Student coordinators act strictly under club bylaws and institutional faculty supervision.`,
        ],
        callout: {
          tone: "info",
          title: "Faculty-Supervised Governance",
          body: "Club data governance and official member policies are administered under Department of CSE Faculty Advisor oversight at Government College of Engineering Kalahandi.",
        },
      },
      {
        id: "ecosystem-scope",
        heading: "2. Three-Platform Ecosystem Scope",
        paragraphs: [
          "The CodeBreakers digital ecosystem spans three distinct applications. This public website (https://www.cbgcek.dev) does not run user accounts, login sessions, payment checkouts, or database forms directly; it showcases club initiatives and links to our member and forms platforms.",
        ],
        bullets: [
          "Public Website (https://www.cbgcek.dev): Showcase of events, faculty leads, active builders, alumni hall of fame, and legal policies.",
          "Member Platform (https://apps.cbgcek.dev): Student member login (Google / GitHub OAuth), attendance, dashboards, certificates, and event registrations.",
          "Forms Platform (https://forms.cbgcek.dev): Dedicated forms, recruitment intakes, feedback, and event submissions.",
        ],
      },
      {
        id: "information-collected",
        heading: "3. Information Collected Across Services",
        paragraphs: [
          "Depending on whether you only browse cbgcek.dev or log into apps.cbgcek.dev / submit a form on forms.cbgcek.dev, the ecosystem may collect:",
        ],
        bullets: [
          "Identity & Contact Data (on apps/forms): Full name, email address, phone number, college roll number, and department/year.",
          "Authentication Data (on apps.cbgcek.dev): OAuth profile identifiers and session metadata from Google or GitHub login.",
          "Academic & Attendance Data (on apps/forms): Branch, semester/year, attendance records, competition standings, and certificate records.",
          "Photographs & Event Media: Member directory portraits (published showcase), event photographs, project thumbnails, and video highlights.",
          "Payment References (occasional paid events on external portals): Transaction ID, payment status, and fee tier — never card numbers, CVV, or UPI PINs.",
          "Technical Preferences (on cbgcek.dev): Browser theme preference, hero intro session flag, and your granular privacy consent record.",
        ],
      },
      {
        id: "purpose-lawful-basis",
        heading: "4. Purpose of Collection & Lawful Processing",
        paragraphs: [
          "Personal data is collected only for defined club, academic, and event purposes: managing club membership, recording semester attendance for CSE/institutional supervision, organizing workshops and hackathons (such as HackVerse), issuing certificates, handling fee reconciliations, and publishing approved member or event showcases.",
          "Where processing relies on consent, consent must be free, specific, informed, unconditional, and unambiguous with separate opt-ins for promotional communications and showcase media. Under India's DPDP Rules, 2025, core statutory notice and processing duties take full legal effect on May 13, 2027; until then, active provisions of the IT Act, 2000 and SPDI Rules, 2011 continue alongside our early privacy controls.",
        ],
      },
      {
        id: "children-under-18",
        heading: "5. Students Under 18 Years of Age",
        paragraphs: [
          "First-year engineering entrants and school/pre-college hackathon participants may occasionally be under 18 years of age. Under Indian law (including Section 9 of the DPDP Act, 2023 scheduled for full substantive commencement in May 2027), processing personal data of an individual below 18 requires verifiable parental or lawful guardian consent unless a valid statutory exemption applies.",
          "Automatic reliance on educational-institution exemptions is not assumed across all CodeBreakers services. Any registration involving a student under 18 follows our dedicated Under-18 & Parental Consent Policy, applies strict privacy defaults (no behavioral tracking or public display of phone numbers/roll numbers/DOB), and prohibits default Aadhaar or government ID document uploads.",
        ],
      },
      {
        id: "sharing-cross-border",
        heading: "6. Third-Party Processors, Sharing & Cross-Border Flows",
        paragraphs: [
          "We do not sell or rent student personal data. Public pages on cbgcek.dev rely strictly on Cloudflare Workers (edge hosting & image delivery), Google Fonts (typography), Cloudinary (hosted showcase media), and optional Google Maps embed on Contact (controlled by your consent preference).",
          "External services such as Google/GitHub OAuth, Neon/PostgreSQL, Vercel, Resend, or approved payment gateways may operate on apps.cbgcek.dev or forms.cbgcek.dev and may process metadata outside India subject to government notifications under Section 17 of the DPDP Act (effective May 13, 2027) and vendor contractual review. See our Third-Party Services Register for full verification statuses.",
        ],
      },
      {
        id: "security-retention-deletion",
        heading: "7. Security Safeguards, Retention & Deletion",
        paragraphs: [
          "All web traffic uses HTTPS/TLS encryption in transit, least-privilege access for faculty/administrative accounts, server-side schema validation on dynamic APIs, and separation between public static assets and private member systems.",
          "Records are kept only according to configurable academic-cycle and institutional retention schedules. Certain fee receipts, attendance logs submitted to department HoDs, and statutory incident logs cannot be immediately erased if legally or institutionally required to be retained.",
        ],
      },
      {
        id: "rights-withdrawal-breach",
        heading: "8. Your Rights, Withdrawal, Grievances & Incidents",
        paragraphs: [
          "You may review permissions, withdraw optional consent (at any time on this site via the footer 'Privacy Choices' control, or via apps.cbgcek.dev for portal records), request correction of inaccurate records, request deletion of optional data, or file a complaint via our Grievance Redressal mechanism.",
          "Security or personal data breach events are escalated under our Incident Response SOP and evaluated against CERT-In Directions, 2022 (6-hour specified incident assessment) and DPDP breach notification readiness (May 13, 2027).",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary:
          "Finalized Privacy Policy covering cbgcek.dev, apps.cbgcek.dev, and forms.cbgcek.dev under Indian IT Act/SPDI Rules and DPDP May 2027 readiness.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: [
      "cookie-policy",
      "parental-consent",
      "data-retention-policy",
      "data-deletion-policy",
      "grievance-redressal",
      "third-party-services",
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms & Conditions and Club Constitution",
    shortTitle: "Terms & Conditions",
    category: "Core Notices",
    description:
      "Rules of website access, club membership eligibility, under-18 capacity clarifications, conduct, IP rights, and governing law.",
    ...SHARED_META,
    applicableScope:
      "Visitors of cbgcek.dev and members participating in CodeBreakers GCEK activities and platforms",
    statutoryReferences: [
      "Indian Contract Act, 1872 (Sections 10 & 11 regarding contractual capacity)",
      "Indian Majority Act, 1875",
      "Digital Personal Data Protection Act, 2023 (Children's data provisions)",
      "Copyright Act, 1957",
    ],
    reviewNotes: [
      "Disciplinary, fee, and institutional escalation matters remain governed by applicable GCEK campus regulations and Department of CSE faculty oversight.",
    ],
    sections: [
      {
        id: "acceptance-capacity",
        heading: "1. Acceptance of Terms & Legal Capacity (Under-18 Safeguard)",
        paragraphs: [
          "By accessing https://www.cbgcek.dev or participating in CodeBreakers GCEK programs, you agree to comply with these Terms & Conditions and applicable campus discipline rules of Government College of Engineering Kalahandi (GCEK).",
          "Under Section 11 of the Indian Contract Act, 1872 and the Indian Majority Act, 1875, individuals below 18 years of age cannot enter into binding contracts on their own. Clicking 'Accept' or creating an account as a minor does NOT replace verifiable parent or legal guardian authorization where legally required for paid events, data processing, or formal agreements.",
        ],
      },
      {
        id: "eligibility-constitution",
        heading: "2. Eligibility, Club Culture & Membership Rules",
        paragraphs: [
          "Membership is open equally to students of all GCEK branches (CSE, ECE, EE, Mechanical, Civil) without branch discrimination ('One Club, One Family'). Members must maintain respectful conduct, academic integrity, zero plagiarism in hackathons, and adherence to GCEK anti-ragging policies.",
          "Attendance, meeting leave notices, annual membership renewal cycles, and office-bearer responsibilities (Secretary, Assistant Secretary, Treasurer, Group Heads) remain governed by club bylaws supervised by the Professor-in-Charge (PIC).",
        ],
      },
      {
        id: "account-security-conduct",
        heading: "3. Account Security & Prohibited Activities",
        paragraphs: [
          "Where you hold an account on external platforms (apps.cbgcek.dev or forms.cbgcek.dev), you are responsible for safeguarding your Google/GitHub login credentials and immediately reporting suspected compromise.",
        ],
        bullets: [
          "No automated scraping, denial-of-service attempts, vulnerability exploitation without responsible disclosure, or probing of restricted endpoints.",
          "No impersonation, falsification of student roll numbers/attendance, or uploading illegal, abusive, or infringing content.",
          "No unauthorized commercial use of the CodeBreakers name, emblem, or GCEK institutional insignia.",
        ],
      },
      {
        id: "ip-student-work",
        heading: "4. Intellectual Property & Student Submissions",
        paragraphs: [
          "Students retain intellectual property ownership of original code, designs, and projects they build during hackathons or sessions, unless a separate written sponsorship/bounty agreement clearly states otherwise. Submitting a project grants CodeBreakers only a limited non-exclusive permission to display the project link/summary when you opt in.",
          "Official website source code, documentation, and brand assets remain protected under the Copyright Act, 1957 and Trade Marks Act, 1999. See our Copyright Policy for licensing details.",
        ],
      },
      {
        id: "suspension-termination-liability",
        heading: "5. Suspension, Availability & Liability Subject to Law",
        paragraphs: [
          "Accounts or event entries involved in misconduct, plagiarism, ragging, or security abuse may be suspended or revoked following review by core leadership and faculty advisors.",
          "Subject to non-excludable rights under applicable Indian law (including the Consumer Protection Act, 2019 where paid events apply), CodeBreakers GCEK and GCEK provide informational web services on an 'as available' basis without guarantee of uninterrupted uptime.",
        ],
      },
      {
        id: "governing-law",
        heading: "6. Governing Law & Jurisdiction",
        paragraphs: [
          `These Terms are governed by the laws of India. Subject to institutional review, disputes arising out of or in connection with external services or events fall under the competent courts having jurisdiction at ${LEGAL_ECOSYSTEM.governance.jurisdictionCity}, Odisha, India.`,
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary:
          "Finalized Terms & Conditions and Club Constitution including Indian Contract Act under-18 capacity protections.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: [
      "privacy-policy",
      "acceptable-use-policy",
      "event-terms",
      "copyright-policy",
      "disclaimer",
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie & Client Storage Policy",
    shortTitle: "Cookie Policy",
    category: "Core Notices",
    description:
      "Transparent inventory of every cookie, localStorage item, and sessionStorage item set by cbgcek.dev and third-party embeds.",
    ...SHARED_META,
    applicableScope: "Public website (cbgcek.dev)",
    statutoryReferences: [
      "Digital Personal Data Protection Act, 2023 & Rules, 2025 (Notice & Consent for tracking technologies, core rules effective May 13, 2027)",
      "IT Act, 2000",
    ],
    reviewNotes: [
      "Strictly accurate to the cbgcek.dev codebase: zero advertising pixels, zero third-party analytics trackers, and zero tracking cookies are installed.",
    ],
    sections: [
      {
        id: "no-tracking-declaration",
        heading: "1. Zero Behavioral Advertising or Tracking Cookies",
        paragraphs: [
          "Unlike commercial websites, cbgcek.dev does NOT load Google Analytics, Meta Pixel, ad networks, or behavioral profiling scripts. Your consent choices never contain pre-ticked optional boxes.",
        ],
      },
      {
        id: "storage-inventory",
        heading: "2. Exact Client Storage Inventory on cbgcek.dev",
        paragraphs: [
          "The following browser storage entries are used cleanly on this site:",
        ],
        bullets: [
          "theme (Essential Cookie & localStorage, 1 year): Remembers whether you selected Dark or Light theme so pages render without flicker.",
          "cb_consent_v1 (Essential Cookie & localStorage, 180 days): Stores your privacy banner decision and policy version.",
          "cb_consent_history_v1 (Essential localStorage): Maintains an append-only local history of consent grants and withdrawals on your browser.",
          "cb_hero_intro_seen (Essential sessionStorage, tab session): Prevents the hero WebGL ASCII loading decode animation from replaying every time you navigate back to Home.",
        ],
      },
      {
        id: "optional-third-party-embeds",
        heading: "3. Optional Third-Party Embeds (Google Maps)",
        paragraphs: [
          "Our Contact page includes an interactive GCE Kalahandi campus map powered by Google Maps (`google.com/maps/embed`). Loading an interactive third-party iframe allows Google to process your IP address and browser headers under Google's own privacy terms.",
          "By default, optional `externalEmbeds` consent starts OFF. You can enable or withdraw this optional consent at any time using the Privacy Choices drawer in the footer or directly on the Contact page.",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary:
          "Finalized client storage inventory and ConsentBanner preference controls for cbgcek.dev.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["privacy-policy", "third-party-services", "disclaimer"],
  },
  {
    slug: "disclaimer",
    title: "Legal & Platform Disclaimer",
    shortTitle: "Disclaimer",
    category: "Core Notices",
    description:
      "Scope of official club information, non-legal-advice notice, institutional disclaimers, and external website responsibility.",
    ...SHARED_META,
    applicableScope: "All pages of cbgcek.dev and linked club materials",
    statutoryReferences: ["Information Technology Act, 2000"],
    reviewNotes: [
      "Published for CodeBreakers GCEK under Department of Computer Science & Engineering supervision.",
    ],
    sections: [
      {
        id: "not-legal-advice",
        heading: "1. Not Certified Legal Advice",
        paragraphs: [
          "Legal documents, compliance guides, and regulatory summaries published in the CodeBreakers Legal Center are structured for institutional transparency, user notice, and regulatory readiness. They do not constitute certified legal counsel or formal statutory opinions. Institutional legal matters remain subject to review by authorized GCEK legal counsel.",
        ],
      },
      {
        id: "educational-club-status",
        heading: "2. Student Club & Institutional Relationship",
        paragraphs: [
          "CodeBreakers is a student-driven coding club supervised by faculty in the Department of CSE at Government College of Engineering Kalahandi. While technical documentation and showcase materials are maintained in good faith by club maintainers, official academic decrees, fee circulars, and statutory college policies are authoritative only when issued via GCEK's official domain (gcekbpatna.ac.in).",
        ],
      },
      {
        id: "external-links",
        heading: "3. External Links & Third-Party Sites",
        paragraphs: [
          "References to external portals (GitHub, Instagram, LinkedIn, Discord, HackVerse external portal, Cloudinary CDNs, or competition judges such as CodeChef/Codeforces) are provided for convenience. CodeBreakers does not control third-party availability or external privacy practices outside our ecosystem.",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized legal and institutional disclaimer.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["legal-notice", "terms-and-conditions", "third-party-services"],
  },
  {
    slug: "legal-notice",
    title: "Legal Notice & Statutory References Register",
    shortTitle: "Legal Notice",
    category: "Core Notices",
    description:
      "Official ecosystem identification, contact channels, governing statutes register, and commencement status under Indian law.",
    ...SHARED_META,
    applicableScope: "CodeBreakers GCEK Public Website & Ecosystem Governance",
    statutoryReferences: [
      "Digital Personal Data Protection Act, 2023 & DPDP Rules, 2025 (MeitY)",
      "Information Technology Act, 2000 & Rules (SPDI Rules 2011; Intermediary Rules 2021)",
      "CERT-In Directions, 2022 (under Section 70B IT Act)",
      "Indian Contract Act, 1872 & Indian Majority Act, 1875",
      "Copyright Act, 1957 & Trade Marks Act, 1999",
      "Consumer Protection Act, 2019 & Payment and Settlement Systems Act, 2007",
    ],
    reviewNotes: [
      "Statutory effective dates reflect official Government of India MeitY notifications verified through December 2026.",
    ],
    sections: [
      {
        id: "entity-identification",
        heading: "1. Ecosystem & Institutional Identification",
        paragraphs: [
          `Club Name: ${LEGAL_ECOSYSTEM.organizationName} (${LEGAL_ECOSYSTEM.organizationType})`,
          `Host Institution: ${LEGAL_ECOSYSTEM.institutionName}, ${LEGAL_ECOSYSTEM.department}`,
          `Campus Location: ${LEGAL_ECOSYSTEM.address}`,
          `Official Contact Email: ${LEGAL_ECOSYSTEM.contacts.clubEmail}`,
          `Office Hours: ${LEGAL_ECOSYSTEM.contacts.grievanceOfficerPhone}`,
        ],
      },
      {
        id: "commencement-register",
        heading: "2. Indian Legal References & Commencement Status (Dec 2026)",
        paragraphs: [
          "To prevent conflating future statutory mandates with currently active rules, we maintain the exact phased status of applicable Indian legislation:",
        ],
        bullets: [
          "DPDP Rules, 2025 (Rules 1, 2, 17–21 — DPBI Establishment): In force since November 13, 2025 (MeitY).",
          "DPDP Rules, 2025 (Rule 4 — Consent Manager Framework): In force since November 13, 2026 (MeitY).",
          "DPDP Act, 2023 Core Obligations & Rules 3, 5–16, 22, 23 (Rule 3 Notice, Data Principal Rights, Verifiable Parental Consent for <18, Security/Breach Reporting, & Sec 44(2) SPDI repeal): Scheduled to commence May 13, 2027.",
          "IT Act, 2000 Section 43A & SPDI Rules, 2011: Remain legally active until omitted/superseded on May 13, 2027 (applicable where body corporate / SPDI criteria are met).",
          "CERT-In Directions, 2022 (6-hour specified cyber incident reporting & 180-day Indian ICT log retention): Active (assessed against covered entity / institutional scope).",
          "Indian Contract Act 1872, Indian Majority Act 1875, Copyright Act 1957, Trade Marks Act 1999, Consumer Protection Act 2019: Active.",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary:
          "Finalized Statutory References Register with verified MeitY DPDP phased timeline through May 13, 2027.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["privacy-policy", "terms-and-conditions", "disclaimer"],
  },
];
