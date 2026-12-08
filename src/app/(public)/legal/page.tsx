import type { Metadata } from "next";

import { pageMetadata } from "@/lib/seo/metadata";

import PageHeader from "@/components/public/PageHeader";
import LegalDirectoryClient from "@/components/legal/LegalDirectoryClient";

export const metadata: Metadata = pageMetadata({
  title: "Legal & Compliance Center",
  description:
    "Official legal policies, privacy notices, under-18 parental consent safeguards, cookie transparency, vendor register, and grievance redressal for CodeBreakers GCEK.",
  path: "/legal",
  kicker: "Governance & Policies",
  keywords: [
    "CodeBreakers legal",
    "GCEK coding club privacy",
    "DPDP compliance GCEK",
    "CodeBreakers grievance redressal",
  ],
});

export default function LegalCenterPage() {
  return (
    <>
      <PageHeader
        kicker="CodeBreakers GCEK · Governance & Regulatory Transparency"
        title="Legal & Policies"
        glow="sky"
        lead="Searchable legal documents, Indian privacy readiness disclosures, third-party vendor notices, and user rights intake."
      />
      <LegalDirectoryClient />
    </>
  );
}
