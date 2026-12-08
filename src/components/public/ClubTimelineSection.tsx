"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { ArrowRight, Sparkles } from "lucide-react";

import type { MilestoneItem } from "@/data/aboutData";

import { Timeline, type TimelineEvent } from "@/components/motion/timeline";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ACTION_BTN_CLS =
  "inline-flex cursor-pointer items-center gap-2 border border-border-input bg-transparent px-4 py-2.5 font-mono text-[11px] font-normal tracking-[0.07em] text-fg-strong uppercase transition-[border-color,color,background-color] duration-150 hover:border-primary hover:bg-surface-hover hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2";

const MILESTONE_DATES: Record<string, string> = {
  "2017": "2017-08-15",
  "2019": "2019-09-01",
  "2021": "2021-10-01",
  "2025": "2025-03-01",
  Present: "2026-01-01",
};

function formatMilestoneDate(date: Date): string {
  const yr = date.getUTCFullYear();
  return yr >= 2026 ? "Present" : String(yr);
}

function formatMilestoneYear(date: Date): string {
  const yr = date.getUTCFullYear();
  return yr >= 2026 ? "NOW" : `’${String(yr).slice(-2)}`;
}

interface ClubTimelineSectionProps {
  milestones: MilestoneItem[];
  showStoryLink?: boolean;
  className?: string;
}

export default function ClubTimelineSection({
  milestones,
  showStoryLink = true,
  className = "",
}: ClubTimelineSectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const scrubRef = useRef<{ scrubTo: (position: number) => void } | null>(null);

  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(
    milestones[0]?.year.toLowerCase() ?? "2017",
  );

  useLenis(() => {
    ScrollTrigger.update();
  });

  const timelineEvents: TimelineEvent[] = useMemo(
    () =>
      milestones.map((milestone) => ({
        id: milestone.year.toLowerCase(),
        date: MILESTONE_DATES[milestone.year] ?? `${milestone.year}-01-01`,
        title: milestone.title,
        description: milestone.description,
        meta: (
          <>
            <Sparkles aria-hidden="true" className="size-3.5 text-primary" />
            <span className="truncate font-mono text-[11px]">
              {milestone.highlight}
            </span>
          </>
        ),
      })),
    [milestones],
  );

  const handleScrubReady = useCallback(
    (api: { scrubTo: (position: number) => void } | null) => {
      scrubRef.current = api;
    },
    [],
  );

  useEffect(() => {
    let active = true;
    const refresh = () => {
      if (active) ScrollTrigger.refresh();
    };
    const rafId = requestAnimationFrame(refresh);
    void document.fonts?.ready?.then(refresh);
    return () => {
      active = false;
      cancelAnimationFrame(rafId);
    };
  }, [milestones.length]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = sectionRef.current;
        if (!el || milestones.length <= 1) return;

        const totalSteps = milestones.length - 1;
        ScrollTrigger.create({
          id: "club-timeline-scroll",
          trigger: el,
          start: "top 68px",
          end: () => `+=${Math.max(1000, totalSteps * 300)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.4,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / totalSteps,
            duration: { min: 0.15, max: 0.3 },
            delay: 0.05,
            ease: "power1.inOut",
          },
          onUpdate: (self) => {
            scrubRef.current?.scrubTo(self.progress * totalSteps);
          },
        });
      });

      return () => mm.revert();
    },
    { scope: wrapperRef, dependencies: [milestones.length] },
  );

  return (
    <div ref={wrapperRef} className="block w-full">
      <section
        ref={sectionRef}
        className={`relative z-10 w-full border-t border-border bg-bg px-[clamp(1.25rem,4vw,40px)] py-12 ${className}`}
      >
        <div className="mb-4 flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
          <div>
            <p className="mt-0 mb-2 font-mono text-[11px] tracking-[0.16em] text-primary uppercase">
              Chronological Record
            </p>
            <h2 className="m-0 font-display text-[clamp(30px,3.8vw,46px)] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase">
              Club Timeline
            </h2>
          </div>
          {showStoryLink && (
            <Link href="/about-us" className={ACTION_BTN_CLS}>
              Full Club Story
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          )}
        </div>

        <Timeline
          events={timelineEvents}
          value={activeMilestoneId}
          onValueChange={setActiveMilestoneId}
          onScrubReady={handleScrubReady}
          formatDate={formatMilestoneDate}
          formatYear={formatMilestoneYear}
          itemWidth={340}
          height={390}
          aria-label="CodeBreakers Club Timeline"
        />
      </section>
    </div>
  );
}
