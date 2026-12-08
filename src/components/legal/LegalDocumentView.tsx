"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp, ChevronDown, Mail } from "lucide-react";

import type { LegalDocument } from "@/data/legal";
import { getLegalDocumentBySlug, LEGAL_ECOSYSTEM } from "@/data/legal";
import { setPreferencesModalOpen } from "@/lib/consent/consentStore";
import PageHeader from "@/components/public/PageHeader";


const FOCUS_CLS =
  "focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2";

const ACTION_CLS = `inline-flex cursor-pointer items-center gap-2 border border-border-input bg-transparent px-3.5 py-2 text-[13px] font-medium text-fg-strong transition-colors hover:border-primary hover:text-primary ${FOCUS_CLS}`;

const H2_CLS =
  "mt-0 mb-4 flex scroll-mt-24 gap-3 text-[20px] leading-[1.35] font-bold text-fg-strong";

const SECTION_CLS =
  "mt-10 border-t border-border-light pt-8 first:mt-0 first:border-t-0 first:pt-0 print:mt-6 print:pt-4";

const NOTE_CLS = "my-5 border-l-[3px] px-5 py-4 text-[14px] leading-[1.65]";
const WARNING_CLS = `${NOTE_CLS} border-warning bg-[var(--warning-bg-light)]`;
const INFO_CLS = `${NOTE_CLS} border-primary bg-surface`;

const REVIEW_HEADING = "Statutory References & Governance Notes";
const HISTORY_HEADING = "Change History";

/** Skips auto-numbering when the heading in the data is already numbered. */
const isNumbered = (heading: string) => /^\s*\d+[.)]/.test(heading);

export default function LegalDocumentView({
  doc,
}: {
  doc: LegalDocument;
}) {
  const related = doc.relatedSlugs
    .map((slug) => getLegalDocumentBySlug(slug))
    .filter((item): item is LegalDocument => Boolean(item));

  const showIntake =
    doc.slug === "grievance-redressal" || doc.slug === "data-deletion-policy";

  const autoNumber = !doc.sections.some((s) => isNumbered(s.heading));

  const toc = [
    ...doc.sections.map((s) => ({ id: s.id, heading: s.heading })),
    { id: "institutional-review", heading: REVIEW_HEADING },
    { id: "change-history", heading: HISTORY_HEADING },
  ];

  const [activeId, setActiveId] = useState(toc[0].id);

  // Highlight the section currently being read.
  useEffect(() => {
    const ids = [
      ...doc.sections.map((s) => s.id),
      "institutional-review",
      "change-history",
    ];

    const onScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      setActiveId(atBottom ? ids[ids.length - 1] : current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [doc]);

  const number = (index: number) =>
    autoNumber ? (
      <span className="min-w-[1.6em] text-primary tabular-nums">
        {index + 1}.
      </span>
    ) : null;

  const tocList = (
    <ol className="m-0 list-none border-l border-border p-0">
      {toc.map((item, index) => {
        const active = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active ? "location" : undefined}
              className={`-ml-px flex gap-2 border-l-2 py-1.5 pl-3.5 text-[13px] leading-[1.45] transition-colors hover:text-primary ${FOCUS_CLS} ${
                active
                  ? "border-primary font-semibold text-primary"
                  : "border-transparent text-fg-secondary"
              }`}
            >
              {autoNumber && (
                <span className="min-w-[1.5em] tabular-nums">{index + 1}.</span>
              )}
              <span>{item.heading}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <PageHeader
        kicker={doc.category}
        title={doc.title}
        lead={doc.description}
      />

      <div className="px-[clamp(1.25rem,4vw,40px)] pb-[88px]">
        {/* Document bar: dates, version and actions */}
        <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-4 border-b border-border py-5">
          <p className="m-0 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-fg-secondary">
            <span>
              Last updated:{" "}
              <strong className="text-fg-strong">{doc.lastUpdated}</strong>
            </span>
            <span>
              Effective:{" "}
              <strong className="text-fg-strong">{doc.effectiveDate}</strong>
            </span>
            <span>Version {doc.version}</span>
            <span>Status: {doc.approvalStatus}</span>
          </p>
          <div className="flex flex-wrap gap-2 print:hidden">
            <button
              type="button"
              className={ACTION_CLS}
              onClick={() => setPreferencesModalOpen(true)}
            >
              Privacy Choices
            </button>
            <Link href="/legal" className={ACTION_CLS}>
              All Legal Documents
            </Link>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1080px] grid-cols-[250px_minmax(0,1fr)] items-start gap-[clamp(32px,5vw,72px)] pt-10 max-[960px]:grid-cols-1 max-[960px]:gap-6 print:block print:pt-4">
          {/* Desktop contents */}
          <nav
            className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto max-[960px]:hidden print:hidden"
            aria-label="Table of contents"
          >
            <p className="mt-0 mb-3 text-[12px] font-bold tracking-[0.08em] text-fg-strong uppercase">
              Contents
            </p>
            {tocList}
          </nav>

          {/* Mobile contents */}
          <details className="group hidden border border-border bg-surface max-[960px]:block print:hidden">
            <summary
              className={`flex cursor-pointer list-none items-center justify-between px-4 py-3 text-[14px] font-semibold text-fg-strong ${FOCUS_CLS}`}
            >
              Contents
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="transition-transform group-open:rotate-180"
              />
            </summary>
            <nav className="px-4 pb-4" aria-label="Table of contents">
              {tocList}
            </nav>
          </details>

          <article
            className="max-w-[92ch] min-w-0 text-[15.5px] leading-[1.75] text-fg [overflow-wrap:anywhere] print:max-w-none print:text-black"
            aria-label={doc.title}
          >
            <dl className="mt-0 mb-10 border-y border-border text-[13.5px]">
              {[
                ["Responsible authority", doc.responsibleAuthority],
                ["Applicable scope", doc.applicableScope],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[190px_minmax(0,1fr)] gap-4 border-b border-border-light py-3 last:border-b-0 max-[600px]:grid-cols-1 max-[600px]:gap-1"
                >
                  <dt className="text-muted">{label}</dt>
                  <dd className="m-0 font-medium text-fg-strong">{value}</dd>
                </div>
              ))}
            </dl>

            <div>
              {doc.sections.map((section, index) => (
                <section
                  key={section.id}
                  aria-labelledby={section.id}
                  className={SECTION_CLS}
                >
                  <h2 id={section.id} className={H2_CLS}>
                    {number(index)}
                    <span>{section.heading}</span>
                  </h2>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="mt-0 mb-4">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-3 mb-4 list-disc pl-6 marker:text-muted">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx} className="mb-2 pl-1">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.callout && (
                    <div
                      className={
                        section.callout.tone === "warning"
                          ? WARNING_CLS
                          : INFO_CLS
                      }
                    >
                      <strong className="mb-1 block text-fg-strong">
                        {section.callout.title}
                      </strong>
                      {section.callout.body}
                    </div>
                  )}
                </section>
              ))}
            </div>
            <section
              aria-labelledby="institutional-review"
              className="mt-10 border-t border-border-light pt-8"
            >
              <h2 id="institutional-review" className={H2_CLS}>
                {number(doc.sections.length)}
                <span>{REVIEW_HEADING}</span>
              </h2>
              <ul className="mt-3 mb-4 list-disc pl-6 marker:text-muted">
                {doc.statutoryReferences.map((ref) => (
                  <li key={ref} className="mb-2 pl-1">
                    {ref}
                  </li>
                ))}
              </ul>
              {doc.reviewNotes.map((note, idx) => (
                <div key={idx} className={INFO_CLS}>
                  <strong>Governance Note:</strong> {note}
                </div>
              ))}
            </section>

            <section
              aria-labelledby="change-history"
              className="mt-10 border-t border-border-light pt-8"
            >
              <h2 id="change-history" className={H2_CLS}>
                {number(doc.sections.length + 1)}
                <span>{HISTORY_HEADING}</span>
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-[13px] [overflow-wrap:normal] print:min-w-0 [&_td]:border-b [&_td]:border-border-light [&_td]:py-3 [&_td]:pr-4 [&_td]:text-left [&_td]:align-top [&_th]:border-b [&_th]:border-border [&_th]:py-2.5 [&_th]:pr-4 [&_th]:text-left [&_th]:font-semibold [&_th]:text-fg-strong">
                  <thead>
                    <tr>
                      <th scope="col">Version</th>
                      <th scope="col">Date</th>
                      <th scope="col">Summary</th>
                      <th scope="col">Prepared By</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doc.changeHistory.map((item) => (
                      <tr key={item.version}>
                        <td>{item.version}</td>
                        <td>{item.date}</td>
                        <td>{item.summary}</td>
                        <td>{item.author}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <div className="mt-10 border border-border bg-surface p-6 text-[14px]">
              <h2 className="mt-0 mb-2 text-[16px] font-bold text-fg-strong">
                Contact Us
              </h2>
              <p className="mt-0 mb-3 text-fg-secondary">
                For questions about this document, write to us.
              </p>
              <address className="mb-3 not-italic">
                <strong className="text-fg-strong">
                  {LEGAL_ECOSYSTEM.organizationName}
                </strong>
                <br />
                {LEGAL_ECOSYSTEM.institutionName}
                <br />
                {LEGAL_ECOSYSTEM.address}
              </address>
              <a
                href={`mailto:${doc.contactEmail}`}
                className={`inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-[3px] ${FOCUS_CLS}`}
              >
                <Mail size={15} aria-hidden="true" />
                {doc.contactEmail}
              </a>
            </div>

            {related.length > 0 && (
              <section
                aria-labelledby="related-docs"
                className="mt-10 print:hidden"
              >
                <h2
                  id="related-docs"
                  className="mt-0 mb-2 text-[16px] font-bold text-fg-strong"
                >
                  Related Legal Documents
                </h2>
                <ul className="m-0 list-none border-t border-border p-0">
                  {related.map((item) => (
                    <li key={item.slug} className="border-b border-border">
                      <Link
                        href={`/legal/${item.slug}`}
                        className={`flex items-center justify-between gap-3 py-3.5 text-[14px] font-medium text-fg-strong transition-colors hover:text-primary ${FOCUS_CLS}`}
                      >
                        <span>{item.shortTitle}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <button
              type="button"
              className={`${ACTION_CLS} mt-8 print:hidden`}
              onClick={() => window.scrollTo({ top: 0 })}
            >
              <ArrowUp size={14} aria-hidden="true" />
              Back to top
            </button>
          </article>
        </div>
      </div>
    </>
  );
}