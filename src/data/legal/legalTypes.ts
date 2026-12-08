import type { ApprovalStatus } from "./legalConfig";

export type LegalDocCategory =
  | "Core Notices"
  | "Student & Media Rights"
  | "Events & Payments"
  | "Security & Operations";

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    tone: "info" | "warning";
    title: string;
    body: string;
  };
}

export interface LegalChangeEntry {
  version: string;
  date: string;
  summary: string;
  author: string;
}

export interface LegalDocument {
  slug: string;
  title: string;
  shortTitle: string;
  category: LegalDocCategory;
  description: string;
  version: string;
  effectiveDate: string;
  lastUpdated: string;
  approvalStatus: ApprovalStatus;
  responsibleAuthority: string;
  applicableScope: string;
  contactEmail: string;
  statutoryReferences: string[];
  reviewNotes: string[];
  sections: LegalSection[];
  changeHistory: LegalChangeEntry[];
  relatedSlugs: string[];
}
