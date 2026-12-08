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

export const STUDENT_MEDIA_DOCUMENTS: LegalDocument[] = [
  {
    slug: "copyright-policy",
    title: "Copyright, Attribution & Open-Source Policy",
    shortTitle: "Copyright Policy",
    category: "Student & Media Rights",
    description:
      "Ownership rules preserving student IP, third-party open-source attribution, college branding approvals, and DMCA/Copyright Act takedown procedure.",
    ...SHARED_META,
    applicableScope:
      "All CodeBreakers websites, repositories, hackathon submissions, and branding assets",
    statutoryReferences: [
      "Copyright Act, 1957 (India)",
      "Trade Marks Act, 1999 (India)",
    ],
    reviewNotes: [
      "Official institutional logos and emblems of Government College of Engineering Kalahandi remain property of GCEK and are reproduced under authorized club context.",
    ],
    sections: [
      {
        id: "student-project-ownership",
        heading: "1. Student Creator Ownership",
        paragraphs: [
          "Students who independently create original software, source code, hardware prototypes, circuit designs, research papers, presentations, graphics, photographs, videos, documentation, or other creative work for a CodeBreakers activity normally remain the owners of that work. Participation in a club activity, workshop, hackathon, competition, or college event does not by itself transfer ownership to CodeBreakers or GCEK.",
          "CodeBreakers may request permission to display, demonstrate, archive, or promote a student's work. Such permission should be limited to the stated purpose and should not be treated as a transfer of ownership. Where possible, the permission should identify the material, permitted platforms, duration, attribution method, and whether the permission can be withdrawn.",
          "A different ownership or licensing arrangement may apply only where the creator has agreed to a separate written sponsorship, prize, employment, institutional research, or project agreement. The terms of that agreement should be explained before the student accepts it. Students should retain a copy of any agreement they sign.",
          "For team projects, students should decide and document who contributed what, who owns each component, who can submit the project, and whether any third-party code or assets are included. CodeBreakers does not decide private ownership disputes between team members.",
          "Students should not submit code, images, datasets, designs, or other materials that they do not own or are not authorized to use. If a project contains third-party material, the team must identify the source and follow the applicable licence or permission terms.",
        ],
      },
      {
        id: "brand-assets",
        heading: "2. CodeBreakers Name, Logo & GCEK Emblem",
        paragraphs: [
          "The CodeBreakers name, wordmark, club emblem, website design elements, and original editorial material are maintained for the club's activities under the supervision and approval structure applicable at GCEK. Users must not copy, modify, sell, or use official club branding in a way that falsely suggests endorsement or an official partnership.",
          "The official name, crest, seal, logo, or other identity assets of Government College of Engineering Kalahandi are separate institutional assets. Their use on websites, posters, certificates, merchandise, sponsor material, or public announcements must follow the college's directions and any required written permission.",
          "A student, sponsor, event partner, or outside organization must obtain approval before using CodeBreakers or GCEK branding in a commercial advertisement, public campaign, product, or communication that could imply institutional endorsement.",
          "Permission to use a logo for one event or publication does not automatically grant permission for future events or unrelated uses. The club may ask for incorrect, misleading, or unauthorized use to be corrected or removed.",
        ],
      },
      {
        id: "oss-register",
        heading: "3. Third-Party & Open-Source Attributions",
        paragraphs: [
          "The website and its related tools may use third-party software, fonts, icons, design components, and other assets. Each item remains subject to its own licence and attribution requirements. A library being publicly available does not mean that it is free of licence conditions.",
          "The project team must check the exact package version and licence file used in the deployed application. The list below is an indicative register of technologies identified for this project, not a substitute for checking the actual dependency tree and licence notices:",
        ],
        bullets: [
          "Next.js, React, React DOM, Tailwind CSS, Vinext, Vite, Wrangler, Zustand, Lenis Smooth Scroll, Lucide Icons.",
          "Typefaces: Handjet, Hanken Grotesk, and JetBrains Mono (Open Font License).",
          "Interactive WebGL shader components (GradientASCII & Grainient) integrated from React Bits. The team must check the applicable component-level terms and preserve any attribution or notices required by the source.",
          "Where a licence requires a copyright notice, attribution, licence text, source disclosure, or notice of changes, the project must provide it in the required form.",
          "Do not assume every dependency uses MIT, Apache-2.0, or the SIL Open Font Licence. Verify each package, font, icon, image, and copied component separately before release.",
          "Maintain a dependency register containing the asset or package name, version, author or source, licence, source URL, and location of the required notice. Recheck the register when dependencies are added or upgraded.",
        ],
      },
      {
        id: "takedown-requests",
        heading: "4. Copyright Complaints & Takedowns",
        paragraphs: [
          "A person who believes that material on cbgcek.dev, a club showcase, or an official CodeBreakers channel infringes their copyright may submit a complaint through the Grievance Redressal page by selecting 'Copyright / IP complaint'.",
          "The complaint should identify the copyrighted work, explain the complainant's ownership or authority to act, provide the exact URL or location of the disputed material, describe why the use is believed to be unauthorized, and provide a reliable contact method.",
          "The club may request reasonable supporting information, temporarily restrict access to disputed material while reviewing the complaint, contact the person who submitted the material, and take appropriate corrective action after review.",
          "Submitting a complaint does not guarantee automatic removal. The club will review the available information, consider any response, and record the decision. Knowingly false or misleading complaints may be rejected.",
          "This internal complaint process does not replace any legal remedy or formal notice procedure available under applicable Indian law.",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized student creator IP protections and open-source attribution policy.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["terms-and-conditions", "grievance-redressal", "media-consent"],
  },
  {
    slug: "acceptable-use-policy",
    title: "Acceptable Use Policy & UGC Assessment",
    shortTitle: "Acceptable Use Policy",
    category: "Student & Media Rights",
    description:
      "Permitted use boundaries for CodeBreakers platforms plus honest intermediary / user-generated content applicability notes.",
    ...SHARED_META,
    applicableScope:
      "Visitors of cbgcek.dev and users accessing apps.cbgcek.dev / forms.cbgcek.dev",
    statutoryReferences: [
      "Information Technology Act, 2000 (Section 66, Section 79)",
      "IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 (assessed conditionally)",
    ],
    reviewNotes: [
      "Public cbgcek.dev hosts zero public comment boards, forums, or user upload forms; therefore CodeBreakers does not assume automatic Intermediary status solely from having external portal links or member accounts.",
    ],
    sections: [
      {
        id: "permitted-use",
        heading: "1. Respectful & Lawful Platform Usage",
        paragraphs: [
          "Users may browse public documentation, inspect event schedules, view information that the club has intentionally made public, and access official registration, membership, event, and form portals for lawful academic and community purposes.",
          "Users must provide accurate information when registering or submitting forms. They must not use another person's account, impersonate a student or official, or misrepresent their position, achievements, or relationship with CodeBreakers or GCEK.",
          "Users are responsible for keeping their login credentials and one-time passwords confidential. If they suspect unauthorized access to an account, they should report it through the official contact or grievance channel without delay.",
          "Access to member-only information is provided for the stated club purpose. Users must not copy, publish, redistribute, or use restricted member information outside that purpose without authorization.",
        ],
        bullets: [
          "Do not attempt unauthorized scanning, credential stuffing, CSRF/XSS injection, or automated denial-of-service against Cloudflare Workers or linked portals.",
          "Do not scrape directory photographs or emails for spam, cold marketing, or harassment.",
          "Do not falsely misrepresent affiliation with CodeBreakers GCEK or GCEK administration.",
          "Do not upload malware, malicious scripts, unlawful material, threatening content, abusive content, or content that violates another person's privacy or intellectual property rights.",
          "Do not interfere with registrations, event submissions, attendance records, quizzes, voting, results, payment workflows, or other platform operations.",
          "Do not attempt to access another student's profile, private form response, attendance record, payment details, administrative dashboard, or restricted database.",
          "Do not bypass rate limits, access controls, verification steps, or other security measures. Do not use automated tools in a way that disrupts the service or creates unreasonable load.",
        ],
      },
      {
        id: "intermediary-assessment",
        heading: "2. User-Generated Content & Intermediary Classification",
        paragraphs: [
          "The public website cbgcek.dev is intended to display information curated by authorized club maintainers. The current public site does not provide open public comment threads, discussion forums, or unrestricted public file-upload facilities.",
          "Separate registration, member, event, or form portals may collect information or accept text, links, documents, and project submissions. The portal operator must identify what users can submit, who can view the submissions, how submissions are reviewed, and whether any material may later be published.",
          "A submission made for internal evaluation is not automatically permission to publish it publicly. Before a project, photograph, testimonial, or other identifiable submission is displayed in a public showcase, the club should check the relevant permission and remove unnecessary personal information.",
          "If a service or feature meets the legal definition of an intermediary under applicable law, the obligations relevant to that service must be assessed separately. The presence of member accounts or links to an external portal does not, by itself, settle the legal classification of every part of the ecosystem.",
          "Users should report unlawful, infringing, harmful, or privacy-invasive content through the grievance channel. Authorized maintainers should preserve relevant records, review the report, and restrict or remove content where justified.",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized Acceptable Use Policy for cbgcek.dev and linked club portals.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["terms-and-conditions", "security-policy", "copyright-policy"],
  },
  {
    slug: "data-retention-policy",
    title: "Data Retention & Archival Policy",
    shortTitle: "Data Retention Policy",
    category: "Student & Media Rights",
    description:
      "Configurable academic-cycle retention periods, anonymization principles, legal holds, and statutory record-keeping exceptions.",
    ...SHARED_META,
    applicableScope:
      "CodeBreakers browser preferences (cbgcek.dev) and configurable schedule for apps.cbgcek.dev / forms.cbgcek.dev",
    statutoryReferences: [
      "Digital Personal Data Protection Act, 2023 (Section 8(7) — scheduled May 13, 2027)",
      "CERT-In Directions, 2022 (180-day ICT log retention requirement)",
      "Institutional financial & academic record norms (GCEK)",
    ],
    reviewNotes: [
      "Retention durations are reviewed each academic cycle by the Faculty Advisor and relevant GCEK departmental or accounts authorities.",
    ],
    sections: [
      {
        id: "configurable-schedules",
        heading: "1. Category-Based Retention Schedule",
        paragraphs: [
          "CodeBreakers collects and retains personal information only for clear club, event, academic, administrative, security, or legal purposes. Information is not kept indefinitely.",
          "The retention windows below govern club operations across academic cycles, aligned with institutional accounting and security practices:",
          "The system should record the purpose, category, collection date, retention start point, proposed expiry date, and any approved reason for extending retention. Access should be limited to people who need the record for their assigned work:",
        ],
        bullets: [
          "Browser Theme Preference (cbgcek.dev): Up to 12 months locally in your browser (cleared immediately via browser settings).",
          "Local Consent Audit State (cbgcek.dev): 180 days on your device until refreshed or cleared.",
          "External Event Registrations & Workshop Forms (apps/forms): Retained for the academic semester plus institutional verification window, then anonymized or purged unless required for certification verification.",
          "Member & Alumni Directory Profiles: Active tenure; graduation transitions profile to public Alumni showcase only while permission remains active.",
          "Financial Receipts & Sponsorship Vouchers (where paid events occur): Retained per GCEK institutional accounting and tax audit requirements.",
          "ICT Security & Access Logs: Configurable target of up to 180 rolling days, subject to the applicable CERT-In directions, system type, hosting arrangement, and institutional review.",
          "When a retention period expires, the system should delete the record securely or anonymize it so that it can no longer reasonably identify an individual. Backups and third-party service copies should be addressed in the deletion schedule.",
          "Where data is shared with hosting, email, authentication, analytics, payment, or form service providers, the club should understand that provider's retention settings and configure them consistently with the approved policy.",
          "Retention periods should be reviewed at least once during each academic cycle and whenever a new category of information or new portal is introduced.",
        ],
      },
      {
        id: "legal-holds",
        heading: "2. Legal Holds & Mandatory Retention Exceptions",
        paragraphs: [
          "A record may need to be retained beyond its normal expiry date when it is relevant to a documented legal hold, disciplinary inquiry, payment dispute, security incident investigation, audit, or mandatory institutional or statutory record-keeping requirement.",
          "Only an authorized person should place or release a legal hold. The record should identify the reason, scope, approving authority, date imposed, review date, and the person responsible for the hold.",
          "A legal hold should apply only to the information reasonably needed for the stated matter. It should not become a reason to retain every record belonging to the student or participant.",
          "When the matter is closed and no other retention requirement applies, the hold should be reviewed and the record should return to the normal deletion or anonymization schedule.",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized category-based retention schedules and legal hold controls.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["data-deletion-policy", "privacy-policy", "security-policy"],
  },
  {
    slug: "data-deletion-policy",
    title: "Data Deletion & Correction Policy",
    shortTitle: "Data Deletion Policy",
    category: "Student & Media Rights",
    description:
      "How students, members, and parents can withdraw consent, correct inaccurate records, or request account and media removal.",
    ...SHARED_META,
    applicableScope:
      "Public data-removal intake, local browser storage, and external portal records (apps.cbgcek.dev / forms.cbgcek.dev)",
    statutoryReferences: [
      "Digital Personal Data Protection Act, 2023 (Sections 6(4), 12 — scheduled May 13, 2027)",
      "IT (SPDI) Rules, 2011 Rule 5(6) (Review & Correction, active until May 13, 2027)",
    ],
    reviewNotes: [
      "Because cbgcek.dev hosts static directory showcases and external portals manage live databases, deletion actions cover both browser-side erasure and faculty/maintainer review for static/external records.",
    ],
    sections: [
      {
        id: "what-you-can-request",
        heading: "1. What You Can Request",
        paragraphs: [
          "A student, member, participant, or other person whose information is handled by the CodeBreakers ecosystem may submit a request to correct information, withdraw optional consent, or request deletion of an account or record. A parent or lawful guardian may submit a request on behalf of a minor after their authority is reasonably verified.",
          "Requests should be submitted through the designated Grievance Redressal or data-rights form. The requester should identify the relevant account, form, event, photograph, or record and provide enough information for the team to locate it. The club should not ask for excessive identity documents merely to process a routine request.",
          "The club may contact the requester to clarify the request or verify that it comes from the relevant person or authorized guardian. Verification information should be used only for that purpose and should not be displayed publicly:",
        ],
        bullets: [
          "Withdrawal of optional consent (website preferences instantly via 'Privacy Choices'; showcase media & promotional updates via official email/grievance tool).",
          "Correction of inaccurate name spelling, graduation batch, role title, or external portfolio URLs shown in the directory.",
          "Removal of identifiable photographs or directory profile entries on cbgcek.dev.",
          "Account deletion or archival of optional form submissions held on apps.cbgcek.dev or forms.cbgcek.dev.",
          "A request may cover one or more services. Users should specify whether they are asking to remove a public profile, close an account, delete a particular form response, remove a photograph, or withdraw a specific permission.",
          "The club should acknowledge the request, verify it where necessary, route it to the relevant data owner, record the decision, and inform the requester when the request has been completed or cannot be fully granted.",
        ],
      },
      {
        id: "exceptions",
        heading: "2. When Complete Deletion Cannot Be Performed Immediately",
        paragraphs: [
          "A deletion request may not result in immediate or complete erasure where a record must be retained for a valid institutional, contractual, security, audit, or legal reason. Examples may include verified fee receipts, college accounts records, attendance already formally submitted to a department, an active disciplinary matter, or security logs that remain within an applicable retention period.",
          "If only part of a record must be retained, the club should remove or anonymize unrelated information wherever reasonably possible. Retained information should be access-restricted and used only for the purpose that justifies keeping it.",
          "The requester should be told, in understandable terms, which information cannot be deleted, why it must be retained, and when it will be reviewed for deletion, where that information can appropriately be disclosed.",
          "Deleting an account may not automatically delete records held independently by the college, a payment provider, an email provider, or another service. The club should explain which system controls each record and route the request to the appropriate authority where possible.",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized rights, correction, and deletion request workflow.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["data-retention-policy", "grievance-redressal", "parental-consent"],
  },
  {
    slug: "grievance-redressal",
    title: "Grievance Redressal & User Rights Portal",
    shortTitle: "Grievance Redressal",
    category: "Student & Media Rights",
    description:
      "Submit privacy complaints, deletion or correction requests, unauthorized photo takedowns, copyright notices, or security reports.",
    ...SHARED_META,
    applicableScope: "CodeBreakers GCEK Ecosystem (cbgcek.dev, apps.cbgcek.dev, forms.cbgcek.dev)",
    statutoryReferences: [
      "Digital Personal Data Protection Act, 2023 (Section 13 & Rules, 2025 — scheduled May 13, 2027)",
      "IT (SPDI) Rules, 2011 Rule 5(9) (Grievance Officer requirement)",
    ],
    reviewNotes: [
      "Grievances are handled confidentially through the Faculty Advisor & Grievance Officer channel at cse.codebreaker@gcekbpatna.ac.in.",
    ],
    sections: [
      {
        id: "grievance-officer",
        heading: "1. Designated Grievance Contact",
        paragraphs: [
          `Designated Officer: ${LEGAL_ECOSYSTEM.contacts.grievanceOfficerName}`,
          `Primary Intake Email: ${LEGAL_ECOSYSTEM.contacts.grievanceOfficerEmail}`,
          `Availability: ${LEGAL_ECOSYSTEM.contacts.grievanceOfficerPhone}`,
          "Submission details are handled confidentially and are never displayed publicly on this website. Access is restricted to the designated officer and authorized staff who need the information to investigate or resolve the matter.",
          "Users should avoid including passwords, OTPs, full payment-card details, or unnecessary identity documents in a complaint. Supporting evidence should be limited to what is relevant to the issue.",
        ],
      },
      {
        id: "complaint-categories",
        heading: "2. Supported Complaint & Request Categories",
        paragraphs: [
          "Use the structured ticket generator below to prepare a tracked submission covering any of these categories:",
        ],
        bullets: [
          "Privacy complaint or unauthorized personal-data exposure",
          "Personal-data correction (name, batch, role, academic details)",
          "Data or account deletion request",
          "Consent withdrawal (including minor parental withdrawal)",
          "Unauthorized photograph / media takedown",
          "Copyright / IP complaint or payment/refund dispute",
          "Security vulnerability or incident disclosure",
          "Event conduct, registration, selection, or participation-related complaint",
          "Payment, receipt, cancellation, or refund-related complaint",
          "Request for clarification about a published CodeBreakers policy",
          "A complaint about unauthorized access, misuse of an account, or exposure of restricted records",
          "The grievance form should ask for a short description, relevant service or event, approximate date, preferred contact method, and supporting evidence where necessary. It should not require information unrelated to the complaint.",
        ],
      },
      {
        id: "submission-and-tracking",
        heading: "3. Submission, Acknowledgement & Tracking",
        paragraphs: [
          "After a grievance is submitted, the system should generate a unique reference number and show a confirmation to the requester. The reference number should be used for later communication without exposing the complaint publicly.",
          "The grievance should be routed to the designated officer or authorized team based on its category. The assigned reviewer should record the review status, relevant actions, communications, and final outcome in a restricted administrative record.",
          "The requester should be able to ask for an update using the reference number and the verified contact method. The portal should not reveal internal notes, another person's information, or confidential investigation material.",
          "The final response explains the resolution in clear terms along with any available institutional escalation route, adhering to applicable Indian law and GCEK review procedures."
        ],
      },
      {
        id: "confidentiality-and-misuse",
        heading: "4. Confidentiality, Evidence & False Reports",
        paragraphs: [
          "Grievance records may contain personal, academic, financial, or security information. They must be accessible only to the designated officer and staff who need access to investigate or resolve the matter.",
          "Evidence should be stored securely and retained only for the period needed for review, appeal, audit, or a legal requirement. Do not attach passwords, OTPs, full card numbers, or unrelated personal documents.",
          "A complaint should be made honestly and with information the requester reasonably believes to be accurate. Deliberately false or abusive submissions may be closed under an approved process, but genuine complaints should not be discouraged merely because they cannot be substantiated."
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized Grievance Redressal procedure, confidentiality safeguards, and tracking workflow.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["data-deletion-policy", "media-consent", "privacy-policy"],
  },
  {
    slug: "parental-consent",
    title: "Under-18 Student Protection & Parental Consent Policy",
    shortTitle: "Parental Consent (<18)",
    category: "Student & Media Rights",
    description:
      "Age-gating safeguards, parent/guardian authorization workflow, no-Aadhaar-by-default rule, and minor privacy protections.",
    ...SHARED_META,
    applicableScope:
      "Any student or participant under 18 years of age registering through apps.cbgcek.dev or forms.cbgcek.dev",
    statutoryReferences: [
      "Indian Majority Act, 1875 (Age of majority: 18 years)",
      "Indian Contract Act, 1872 (Section 11)",
      "Digital Personal Data Protection Act, 2023 (Section 9) & DPDP Rules, 2025 (Rule 10 — Verifiable Parental Consent, scheduled May 13, 2027)",
    ],
    reviewNotes: [
      "Verifiable parent/guardian authorization follows institutional guardian verification procedures without collecting Aadhaar scans by default, aligned with DPDP Rules 2025 Rule 10 (scheduled May 13, 2027).",
    ],
    sections: [
      {
        id: "age-verification-rule",
        heading: "1. Mandatory Age Distinction & No Assumed Blanket Exemption",
        paragraphs: [
          "Although GCEK is an educational institution, CodeBreakers club workshops, external hackathons (such as HackVerse), newsletters, and social media promotions are not automatically assumed exempt from parental consent rules across every activity.",
          "Whenever the registration process identifies a participant as under 18, the system should apply the approved minor-protection workflow before activating an account or enabling an activity that requires guardian authorization. The date of birth should be used for age determination and should not be displayed publicly.",
          "The registration page should explain why age information is requested, how it is used, who can access it, and what step is required from a parent or lawful guardian. The system should collect only the minimum information needed for the approved verification process.",
          "A registration requiring guardian authorization remains in an unactivated review state until parent/guardian verification completes, rather than activating solely upon student email submission.",
        ],
      },
      {
        id: "minor-safeguards",
        heading: "2. Strict Child Protection & Minimization Defaults",
        paragraphs: [
          "For all verified or suspected under-18 participants, platforms enforce strict privacy-by-default safeguards:",
        ],
        bullets: [
          "No behavioral tracking, profiling, or targeted promotional messaging.",
          "Zero public display of phone numbers, roll numbers, home addresses, or dates of birth.",
          "Restricted profile visibility and restricted access to academic/attendance metadata.",
          "Separate, un-bundled optional permission required from the parent/guardian before publishing identifiable photographs or videos.",
          "No default collection of Aadhaar scans, PAN cards, or government identity documents.",
          "Do not publish a minor's date of birth, personal phone number, email address, roll number, home address, guardian contact details, or private academic information in a public directory.",
          "Do not enable public direct messaging, public profile discovery, or unnecessary location sharing for minor accounts.",
          "Restrict staff access to minor records according to role and need. Administrative access should be logged, and access should be removed when a staff member no longer requires it.",
          "Do not use a minor's information for unrelated advertising, profiling, behavioural analytics, or promotional campaigns. Any permitted communication should be limited to the stated activity and approved purpose.",
          "If a security incident may affect a minor's information, restrict further exposure, preserve relevant evidence, notify the responsible institutional authority, and follow the applicable incident-response process.",
        ],
      },
      {
        id: "parent-withdrawal",
        heading: "3. Parental Review & Withdrawal Mechanism",
        paragraphs: [
          "A parent or lawful guardian may ask what optional permissions have been recorded for the minor and may request withdrawal through the Grievance Redressal portal or the verified official club or faculty contact.",
          "After the requester's authority is reasonably verified, the club should stop the optional processing covered by the withdrawal, such as future promotional use of a photograph or inclusion in a public showcase. The club should also review existing published material and remove, blur, or restrict it where appropriate.",
          "Withdrawal of optional promotional consent should not automatically cancel a student's academic registration or participation where that activity can continue without the optional use. If a particular activity genuinely requires a specific permission, that requirement should be explained before registration.",
          "The club should record the withdrawal date, scope, verification outcome, actions taken, and any limited reason why a particular record must still be retained.",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary:
          "Finalized under-18 student protection and guardian authorization framework.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["privacy-policy", "media-consent", "terms-and-conditions"],
  },
  {
    slug: "media-consent",
    title: "Photography, Video & Media Consent Policy",
    shortTitle: "Media Consent",
    category: "Student & Media Rights",
    description:
      "Granular permissions for event photography, video reels, galleries, interviews, and student project showcases, plus photo removal requests.",
    ...SHARED_META,
    applicableScope:
      "Event galleries, member portraits, promo reels, social posts (Instagram/LinkedIn/X), and showcase pages on cbgcek.dev",
    statutoryReferences: [
      "Digital Personal Data Protection Act, 2023 (Specific consent — scheduled May 13, 2027)",
      "Copyright Act, 1957 & Right to Privacy jurisprudence (Art. 21 Constitution of India)",
    ],
    reviewNotes: [
      "Club media coordinators must verify media consent status on event forms/portals prior to publishing identifiable close-ups or interviews.",
    ],
    sections: [
      {
        id: "granular-purposes",
        heading: "1. Event Attendance Does Not Equal Blanket Promotional Consent",
        paragraphs: [
          "CodeBreakers may take photographs or videos at workshops, lectures, hackathons, meetings, and other club activities for documentation and communication. However, attending an event should not be treated as blanket permission to use an identifiable person's image in every publication or promotional channel.",
          "The registration or event notice should explain whether photography or recording will take place, the purposes for which media may be used, the channels where it may appear, and how a participant can ask a question or raise an objection.",
          "Where the club seeks optional permission for a specific use, that permission should be clear, informed, purpose-specific, and separate from unrelated mandatory registration terms. Refusing optional promotional use should not by itself prevent participation unless a particular recording or showcase is an essential part of the activity and this is explained in advance.",
          "The club should avoid publishing sensitive, embarrassing, misleading, or contextually inappropriate images. Extra care should be taken with close-up portraits, interviews, name tags, screen displays, certificates, and images that reveal private student information.",
          "The following permissions should be presented separately so that a participant can understand and choose each intended use:",
        ],
        bullets: [
          "On-site documentary event photography / wide crowd capture.",
          "Dedicated public website galleries (cbgcek.dev) & alumni/developer directories.",
          "Social media posts and short-form promotional highlight reels (Instagram, LinkedIn).",
          "Recorded interviews, demo pitches, and student project showcases.",
          "Permission for one category does not automatically grant permission for another category. For example, permission to include a person in an event gallery does not automatically authorize a promotional interview or a social media advertisement.",
          "The media team should record the consent status against the relevant participant and event. Before publishing identifiable media, the publisher should verify that the permission covers the intended content, purpose, and platform.",
        ],
      },
      {
        id: "removal-takedown",
        heading: "2. Withdrawal & Photo Removal Workflow",
        paragraphs: [
          "A member, alumnus, event participant, or verified parent or guardian of a minor may request removal, blurring, cropping, or restricted publication of an identifiable photograph or video appearing on cbgcek.dev or an official CodeBreakers channel.",
          "The request should include the page or post URL, the event or approximate publication date, and a description of the image or video. The requester should provide only enough information to help the media team locate the material.",
          "The club should review the request promptly, restrict further planned use while it is being reviewed where appropriate, and remove, blur, crop, or replace the media when the request is accepted. If the material cannot be removed from a third-party platform directly, the club should explain the limitation and take reasonable steps available to it.",
          "A request may be submitted through the Grievance Redressal portal by selecting 'Unauthorized photograph' or 'Consent withdrawal'. The club should record the request, action taken, date of completion, and any reason for not taking the requested action.",
          "A participant's withdrawal of permission applies to future optional use and should trigger a review of existing club-controlled publications. It may not be technically possible to retrieve copies already shared, downloaded, reposted, or cached by other users or third-party platforms.",
        ],
      },
    ],
    changeHistory: [
      {
        version: "2026.12",
        date: "2026-12-05",
        summary: "Finalized media consent purposes and photograph takedown workflow.",
        author: "CodeBreakers GCEK",
      },
    ],
    relatedSlugs: ["parental-consent", "grievance-redressal", "privacy-policy"],
  },
];
