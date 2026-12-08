"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowLeft, Compass } from "lucide-react";

import { FlickeringGrid } from "@/components/ui/flickering-grid";
import { CLUB_EMAIL } from "@/lib/seo/metadata";
import { useThemeStore } from "@/lib/stores/theme";

const QUICK_LINKS = [
  { href: "/events", label: "Events" },
  { href: "/developers", label: "Developers" },
  { href: "/projects", label: "Projects" },
  { href: "/about-us", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const NOT_FOUND_STAGE_CLS =
  "relative flex flex-1 items-center justify-center min-h-[calc(100vh-140px)] py-20 overflow-hidden bg-bg border-b border-border px-[clamp(1.25rem,4vw,40px)] min-[1021px]:pt-[120px] max-[900px]:min-h-0 max-[900px]:pt-[64px] max-[900px]:pb-[72px]";

export default function NotFoundContent() {
  const stageRef = useRef<HTMLDivElement>(null);
  const theme = useThemeStore((s) => s.theme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".nf-copy-item", {
          opacity: 0,
          y: 18,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });
      });

      return () => mm.revert();
    },
    { scope: stageRef },
  );

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 z-[1] [mask-image:radial-gradient(ellipse_at_center,white_35%,transparent_88%)]"
        aria-hidden="true"
      >
        <FlickeringGrid
          squareSize={4}
          gridGap={6}
          flickerChance={0.28}
          color={isLight ? "#0369a1" : "#22d3ee"}
          maxOpacity={isLight ? 0.18 : 0.24}
        />
      </div>

      <div
        ref={stageRef}
        className="relative z-[4] mx-auto flex w-full max-w-[660px] flex-col items-center text-center"
      >
      <div className="nf-copy-item mb-6 inline-flex items-center gap-2.5 border border-danger/35 bg-danger/10 px-3 py-1.5 font-mono text-[11px] font-normal tracking-[0.18em] text-danger uppercase">
        <span
          aria-hidden="true"
          className="size-1.5 animate-pulse rounded-full bg-danger"
        />
        <span>Error 404 · Signal Refracted</span>
      </div>

      <p className="nf-copy-item m-0 font-display text-[clamp(108px,14vw,200px)] leading-[0.8] font-bold tracking-[0.02em] text-fg-strong uppercase">
        404
      </p>

      <h1 className="nf-copy-item mt-6 mb-0 [text-wrap:pretty] text-[clamp(28px,3.2vw,42px)] leading-[1.08] font-bold tracking-[-0.025em] text-fg-strong">
        This route refracted somewhere else.
      </h1>

      <p className="nf-copy-item mt-4 mb-0 max-w-[480px] text-[16.5px] leading-[1.65] text-fg-secondary">
        The link you followed may be broken, removed, or moved to another sector
        of the CodeBreakers platform.
      </p>

      <div className="nf-copy-item mt-9 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-[6px] bg-btn-primary px-6 py-[14px] text-[14.5px] font-bold whitespace-nowrap text-btn-primary-ink transition-colors duration-200 hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Back home
        </Link>
        <Link
          href="/events"
          className="inline-flex items-center gap-2 rounded-[6px] border border-border-input bg-surface px-6 py-[14px] text-[14.5px] font-semibold whitespace-nowrap text-fg-strong transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
        >
          <Compass size={15} aria-hidden="true" />
          Explore events
        </Link>
      </div>

      <nav
        className="nf-copy-item mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-border-light pt-6"
        aria-label="Elsewhere on the site"
      >
        {QUICK_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="font-mono text-[11px] font-normal tracking-[0.08em] text-muted uppercase transition-colors duration-200 hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
          >
            {label}
          </Link>
        ))}
        <a
          href={`mailto:${CLUB_EMAIL}`}
          className="font-mono text-[11px] font-normal tracking-[0.08em] text-muted uppercase transition-colors duration-200 hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
        >
          Report a broken link
        </a>
      </nav>
      </div>
    </>
  );
}
