"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  LEGAL_CATEGORIES,
  LEGAL_DOCUMENTS,
  LEGAL_ECOSYSTEM,
} from "@/data/legal";
import { setPreferencesModalOpen } from "@/lib/consent/consentStore";

export default function LegalDirectoryClient() {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();

  const matches = term
    ? LEGAL_DOCUMENTS.filter(
        (doc) =>
          doc.title.toLowerCase().includes(term) ||
          doc.description.toLowerCase().includes(term) ||
          doc.category.toLowerCase().includes(term) ||
          doc.statutoryReferences.some((r) => r.toLowerCase().includes(term)),
      )
    : LEGAL_DOCUMENTS;

  return (
    <div className="px-[clamp(1.25rem,4vw,40px)] pt-11 pb-[88px]">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-border bg-surface px-5 py-[18px]">
        <div className="m-0 text-[13.5px] leading-[1.55] text-fg-secondary [&_strong]:text-fg-strong">
          <strong>Policy Version:</strong>{" "}
          {LEGAL_ECOSYSTEM.governance.policyVersion} ·{" "}
          <strong>Status:</strong>{" "}
          {LEGAL_ECOSYSTEM.governance.approvalStatus}
          <br />
          {LEGAL_ECOSYSTEM.dpdpTimeline.statusNote}
        </div>

        <div className="flex flex-wrap gap-2.5">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search legal documents & laws..."
            aria-label="Search legal documents"
            className="w-[min(320px,100%)] border border-border-input bg-bg px-3.5 py-2.5 font-inherit text-[13.5px] text-fg-strong focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
          />
          <button
            type="button"
            className="inline-flex cursor-pointer items-center justify-center gap-[7px] border border-border-input bg-surface-secondary px-3 py-[9px] font-mono text-[11px] font-normal tracking-[0.07em] text-fg-strong uppercase transition-colors hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
            onClick={() => setPreferencesModalOpen(true)}
          >
            Privacy Choices
          </button>
          <Link
            href="/legal/grievance-redressal"
            className="inline-flex cursor-pointer items-center gap-2 bg-btn-primary px-[18px] py-[11px] text-[13px] font-bold text-btn-primary-ink transition-colors hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
          >
            Submit Grievance
          </Link>
        </div>
      </div>

      {LEGAL_CATEGORIES.map((category) => {
        const docs = matches.filter((doc) => doc.category === category);
        if (docs.length === 0) return null;

        return (
          <section
            key={category}
            className="mt-10 first-of-type:mt-0"
            aria-labelledby={`cat-${category}`}
          >
            <h2
              id={`cat-${category}`}
              className="mt-0 mb-[18px] border-b border-border pb-3 font-display text-[clamp(34px,4vw,52px)] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase"
            >
              {category}
            </h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
              {docs.map((doc) => (
                <Link
                  key={doc.slug}
                  href={`/legal/${doc.slug}`}
                  className="flex flex-col justify-between gap-3.5 border border-border bg-surface p-[22px] transition-[border-color,background-color] duration-200 hover:border-primary hover:bg-surface-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-normal tracking-[0.08em] text-primary uppercase">
                      <span>v{doc.version}</span>
                      <span>{doc.approvalStatus}</span>
                    </div>
                    <h3 className="mt-2 mb-1.5 text-[18px] font-bold text-fg-strong">
                      {doc.title}
                    </h3>
                    <p className="m-0 text-[13.5px] leading-[1.55] text-fg-secondary">
                      {doc.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-normal tracking-[0.07em] text-muted uppercase">
                    Read Policy
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
