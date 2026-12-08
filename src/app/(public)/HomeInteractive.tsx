"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

import { CLUB_FAQS, INTERACTIVE_TRACKS } from "@/data";
import { cn } from "@/lib/utils";

export function DomainConsole() {
  const [activeId, setActiveId] = useState(INTERACTIVE_TRACKS[0].id);
  const active =
    INTERACTIVE_TRACKS.find((track) => track.id === activeId) ??
    INTERACTIVE_TRACKS[0];

  return (
    <div
      className="relative mt-10 border border-border bg-surface"
      style={{ "--accent": active.accent } as CSSProperties}
    >
      <div
        className="h-[3px] bg-[var(--accent,var(--primary))]"
        aria-hidden="true"
      />
      <div
        className="grid grid-cols-4 border-b border-border max-[1100px]:grid-cols-2"
        role="tablist"
        aria-label="Club tracks"
      >
        {INTERACTIVE_TRACKS.map((track) => {
          const isSelected = track.id === active.id;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={cn(
                "cursor-pointer border-0 border-r border-border-light px-[18px] py-[15px] text-left font-mono text-[11px] font-normal tracking-[0.08em] uppercase transition-[background-color,color] duration-200 last:border-r-0 hover:bg-surface-hover hover:text-fg-strong focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 max-[1100px]:even:border-r-0 max-[1100px]:[&:nth-child(-n+2)]:border-b",
                isSelected
                  ? "bg-primary-alpha text-[var(--accent,var(--primary))]"
                  : "bg-transparent text-muted",
              )}
              onClick={() => setActiveId(track.id)}
            >
              {track.tabLabel}
            </button>
          );
        })}
      </div>

      <div
        className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-10 p-[clamp(24px,3vw,40px)] max-[1100px]:grid-cols-1 max-[1100px]:gap-6"
        role="tabpanel"
      >
        <div className="min-w-0">
          <span className="inline-block border border-[var(--accent,var(--primary))] px-2.5 py-1 font-mono text-[10px] font-normal tracking-[0.1em] text-[var(--accent,var(--primary))] uppercase">
            {active.badge}
          </span>
          <h3 className="mt-4 mb-3 text-[clamp(24px,2.6vw,34px)] leading-[1.1] font-bold tracking-[-0.02em] text-fg-strong">
            {active.title}
          </h3>
          <p className="m-0 text-[15.5px] leading-[1.6] text-fg-secondary">
            {active.description}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-6 border-l border-border-light pl-8 max-[1100px]:border-t max-[1100px]:border-l-0 max-[1100px]:pt-6 max-[1100px]:pl-0">
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[14.5px] text-fg [&_li]:flex [&_li]:gap-2.5 [&_li]:leading-[1.5] [&_li_span]:font-bold [&_li_span]:text-[var(--accent,var(--primary))]">
            {active.highlights.map((item) => (
              <li key={item}>
                <span aria-hidden="true">-</span>
                {item}
              </li>
            ))}
          </ul>

          <Link
            href={active.href}
            className="inline-flex items-center gap-[9px] self-start border border-[var(--accent,var(--primary))] px-[18px] py-[11px] font-mono text-[11px] font-normal tracking-[0.08em] text-[var(--accent,var(--primary))] uppercase transition-[background-color,color] duration-200 hover:bg-[var(--accent,var(--primary))] hover:text-btn-primary-ink focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
          >
            {active.linkText}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(CLUB_FAQS[0]?.id ?? null);

  return (
    <div className="mx-auto mt-6 max-w-7xl border-t border-border-light">
      {CLUB_FAQS.map((faq, index) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="border-b border-border-light">
            <button
              type="button"
              className="grid w-full cursor-pointer grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-5 border-0 bg-transparent px-3 py-[22px] text-left text-fg-strong transition-colors duration-200 hover:bg-surface-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 max-[760px]:grid-cols-[32px_minmax(0,1fr)_auto] max-[760px]:gap-3"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
            >
              <span className="font-mono text-[11px] font-normal tracking-[0.08em] text-primary uppercase">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[18px] leading-[1.3] font-semibold tracking-[-0.01em]">
                {faq.question}
              </span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={cn(
                  "text-muted transition-transform duration-200",
                  isOpen && "rotate-180 text-primary",
                )}
              />
            </button>
            {isOpen && (
              <p className="m-0 max-w-[820px] pt-0 pr-10 pb-6 pl-[76px] text-[15.5px] leading-[1.65] text-fg-secondary max-[760px]:px-3 max-[760px]:pt-0 max-[760px]:pb-5 max-[760px]:pl-11">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
