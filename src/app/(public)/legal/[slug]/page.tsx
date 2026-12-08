import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getLegalDocumentBySlug, LEGAL_DOCUMENTS } from "@/data/legal";
import { pageMetadata } from "@/lib/seo/metadata";

import LegalDocumentView from "@/components/legal/LegalDocumentView";

interface Props {
  params: Promise<{ slug: string }>;
}

const REDIRECTED_LEGAL_SLUGS = new Set([
  "privacy-policy",
  "terms-and-conditions",
]);

export function generateStaticParams() {
  return LEGAL_DOCUMENTS.filter(
    (doc) => !REDIRECTED_LEGAL_SLUGS.has(doc.slug),
  ).map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDocumentBySlug(slug);
  if (!doc) return {};

  return pageMetadata({
    title: doc.title,
    description: doc.description,
    path: `/legal/${doc.slug}`,
    kicker: "Legal & Compliance",
    keywords: [
      doc.title,
      `CodeBreakers ${doc.title}`,
      "CodeBreakers legal",
      "GCEK coding club policy",
    ],
  });
}

export default async function LegalDocumentPage({ params }: Props) {
  const { slug } = await params;
  const doc = getLegalDocumentBySlug(slug);

  if (!doc) {
    notFound();
  }

  return <LegalDocumentView doc={doc} />;
}
