import type { Metadata } from "next";

import { getLegalDocumentBySlug } from "@/data/legal";
import { pageMetadata } from "@/lib/seo/metadata";

import LegalDocumentView from "@/components/legal/LegalDocumentView";

const privacyDoc = getLegalDocumentBySlug("privacy-policy")!;

export const metadata: Metadata = pageMetadata({
  title: privacyDoc.title,
  description: privacyDoc.description,
  path: "/privacy",
  kicker: "Legal & Compliance",
  keywords: [
    "CodeBreakers Privacy Policy",
    "CodeBreakers data protection",
    "GCEK coding club privacy policy",
  ],
});

export default function PrivacyPage() {
  return <LegalDocumentView doc={privacyDoc} />;
}
