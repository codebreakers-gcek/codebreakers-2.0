import { CORE_LEGAL_DOCUMENTS } from "./coreDocs";
import { OPERATIONS_LEGAL_DOCUMENTS } from "./operationsDocs";
import { STUDENT_MEDIA_DOCUMENTS } from "./studentMediaDocs";
import type { LegalDocCategory, LegalDocument } from "./legalTypes";

export { LEGAL_ECOSYSTEM, CONSENT_POLICY_VERSION } from "./legalConfig";
export type { ApprovalStatus } from "./legalConfig";
export type {
  LegalChangeEntry,
  LegalDocCategory,
  LegalDocument,
  LegalSection,
} from "./legalTypes";

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  ...CORE_LEGAL_DOCUMENTS,
  ...STUDENT_MEDIA_DOCUMENTS,
  ...OPERATIONS_LEGAL_DOCUMENTS,
];

export const LEGAL_CATEGORIES: LegalDocCategory[] = [
  "Core Notices",
  "Student & Media Rights",
  "Events & Payments",
  "Security & Operations",
];

export function getLegalDocumentBySlug(slug: string): LegalDocument | undefined {
  return LEGAL_DOCUMENTS.find((doc) => doc.slug === slug);
}
