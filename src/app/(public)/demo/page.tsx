import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles, Terminal } from "lucide-react";

import { generateSEO } from "@/lib/seo/metadata";
import ScatterReveal from "@/components/animationComponents/scatterReveal/scatterReveal";

export const metadata: Metadata = generateSEO({
  title: "ScatterReveal Demo",
  description:
    "Interactive GSAP ScrollTrigger & SplitType 3D word-scatter reveal demonstration built in TypeScript.",
  path: "/demo",
  noIndex: true,
});

const HIGHLIGHTS = [
  {
    index: "01",
    title: "3D Word Scatter",
    detail:
      "SplitType segments the sticky heading into word nodes animated along z-depth, rotationX, and staggered scale under ScrollTrigger scrub.",
    Icon: Sparkles,
  },
  {
    index: "02",
    title: "75% Crossfade Reveal",
    detail:
      "As scatter progress crosses 75%, the underlying content surface fades smoothly into view with pointer-events unlocked automatically.",
    Icon: Layers,
  },
  {
    index: "03",
    title: "TypeScript + Lenis Sync",
    detail:
      "Uses @gsap/react useGSAP() lifecycle cleanup, SplitType revert(), prefers-reduced-motion fallback, and Lenis scroll synchronization.",
    Icon: Terminal,
  },
];

export default function DemoPage() {
  return (
    <div className="bg-bg text-fg-strong">
      <ScatterReveal
        quote="Great interfaces are engineered pixel by pixel until motion feels invisible."
        quoteClass="font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[0.98] font-bold tracking-[0.02em] text-fg-strong uppercase"
      >
        <section className="min-h-screen border-t border-border bg-bg px-[clamp(1.25rem,4vw,40px)] pt-28 pb-24">
          <div className="mx-auto flex max-w-[1100px] flex-col gap-12">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-7">
              <div>
                <p className="mt-0 mb-3 font-mono text-[11px] tracking-[0.18em] text-primary uppercase">
                  GSAP ScrollTrigger · ScatterReveal
                </p>
                <h1 className="m-0 font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-[0.94] font-bold tracking-[0.03em] text-fg-strong uppercase">
                  Revealed Behind the Scatter
                </h1>
              </div>
              <p className="m-0 max-w-[420px] text-[15px] leading-relaxed text-fg-secondary">
                Scroll back up to reassemble every scattered word in reverse, or
                jump directly into our featured projects showcase.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
              {HIGHLIGHTS.map(({ index, title, detail, Icon }) => (
                <article
                  key={index}
                  className="flex flex-col justify-between gap-5 bg-surface p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-primary uppercase">
                        {index}
                      </span>
                      <Icon
                        size={16}
                        aria-hidden="true"
                        className="text-muted"
                      />
                    </div>
                    <h2 className="mt-4 mb-2 font-display text-[1.6rem] leading-tight font-bold tracking-[0.02em] text-fg-strong uppercase">
                      {title}
                    </h2>
                    <p className="m-0 text-[14px] leading-relaxed text-fg-secondary">
                      {detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-btn-primary bg-btn-primary px-6 py-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-btn-primary-ink uppercase transition-colors hover:border-btn-primary-hover hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                Explore Projects
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-border-input bg-surface px-6 py-3 font-mono text-[11px] tracking-[0.16em] text-fg-strong uppercase transition-colors hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                Back Home
              </Link>
            </div>
          </div>
        </section>
      </ScatterReveal>
    </div>
  );
}
