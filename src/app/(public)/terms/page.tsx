import type { Metadata } from "next";

import { getLegalDocumentBySlug } from "@/data/legal";
import { pageMetadata } from "@/lib/seo/metadata";

import LegalDocumentView from "@/components/legal/LegalDocumentView";

const termsDoc = getLegalDocumentBySlug("terms-and-conditions")!;

export const metadata: Metadata = pageMetadata({
  title: termsDoc.title,
  description: termsDoc.description,
  path: "/terms",
  kicker: "CodeBreakers Constitution",
  keywords: [
    "CodeBreakers Constitution",
    "CodeBreakers Terms and Conditions",
    "GCEK coding club rules",
  ],
});

export default function TermsPage() {
  return <LegalDocumentView doc={termsDoc} />;
}
