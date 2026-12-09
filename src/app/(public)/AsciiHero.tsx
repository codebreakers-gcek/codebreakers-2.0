"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { useThemeStore } from "@/lib/stores/theme";
import { EXTERNAL_PORTAL_URL } from "@/lib/seo/metadata";

import GradientASCII from "@/components/public/GradientASCII";

const DARK_COLORS = ["#0f172a", "#1d4ed8", "#22d3ee", "#67e8f9"];
const LIGHT_COLORS = ["#1e40af", "#0284c7", "#06b6d4", "#38bdf8"];
const HERO_INTRO_KEY = "cb_hero_intro_seen";

let heroIntroPlayed = false;

function hasSeenHeroIntro(): boolean {
  if (heroIntroPlayed) return true;
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(HERO_INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

function markHeroIntroSeen(): void {
  heroIntroPlayed = true;
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(HERO_INTRO_KEY, "1");
  } catch {
    // Ignore storage restriction errors in private browsing
  }
}

export default function AsciiHero() {
  const theme = useThemeStore((s) => s.theme);
  const [mounted, setMounted] = useState(false);
  const [playIntro] = useState(() => !hasSeenHeroIntro());

  useEffect(() => {
    setMounted(true);
    if (!playIntro) return;
    // Delay slightly so React StrictMode double-mount in dev does not suppress the first reveal
    const timer = window.setTimeout(markHeroIntroSeen, 250);
    return () => window.clearTimeout(timer);
  }, [playIntro]);

  const isLight = mounted && theme === "light";

  return (
    <section
      id="top"
      className="[--background:var(--prism-ground)] [--surface:var(--prism-surface)] [--border:var(--prism-line)] [--border-input:var(--prism-line-strong)] [--foreground-strong:var(--prism-ink)] [--foreground-secondary:var(--prism-ink-soft)] [--muted-lighter:var(--prism-ink-faint)] relative z-[2] flex min-h-[clamp(580px,82vh,840px)] items-center justify-center overflow-hidden border-b border-border bg-bg px-[clamp(1.25rem,4vw,40px)] py-[clamp(56px,7vw,96px)] max-[900px]:min-h-0 max-[900px]:pt-16 max-[900px]:pb-[60px] min-[1021px]:min-h-[clamp(640px,88vh,880px)] min-[1021px]:pt-[clamp(108px,10vw,136px)]"
    >
      <div
        className="absolute inset-0 z-0 [background:radial-gradient(ellipse_90%_65%_at_50%_72%,rgba(29,78,216,0.38)_0%,rgba(14,165,233,0.22)_38%,rgba(4,7,13,0.92)_78%)] light:[background:radial-gradient(ellipse_90%_65%_at_50%_72%,rgba(56,189,248,0.28)_0%,rgba(30,64,175,0.12)_42%,transparent_78%)]"
        aria-hidden="true"
      >
        <GradientASCII
          colors={isLight ? LIGHT_COLORS : DARK_COLORS}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.82}
          glyphOpacity={isLight ? 0.72 : 0.85}
          gradientOpacity={isLight ? 0.45 : 0.9}
          glow={isLight ? 0.08 : 0.25}
          flicker={0.22}
          softness={0.5}
          flow={0.55}
          speed={1}
          grain={0.07}
          mouseInteraction
          scrambleRadius={0.11}
          clickEffect="wave"
          intro={playIntro}
          lightMode={isLight}
          fontFamily="var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-[1] [background:radial-gradient(ellipse_68%_58%_at_50%_48%,color-mix(in_srgb,var(--background)_36%,transparent)_0%,color-mix(in_srgb,var(--background)_18%,transparent)_52%,transparent_100%),linear-gradient(180deg,color-mix(in_srgb,var(--background)_16%,transparent)_0%,transparent_20%,transparent_80%,color-mix(in_srgb,var(--background)_48%,transparent)_100%)]"
        aria-hidden="true"
      />

      <div className="pointer-events-none relative z-[2] flex w-full justify-center">
        <div className="relative mx-auto flex w-full max-w-[780px] min-w-0 flex-col items-center text-center motion-safe:animate-[heroRise_0.8s_ease-out_both] max-[900px]:max-w-[680px]">
          <div className="mb-[18px] inline-flex items-center justify-center">
            <Image
              src="/codebreakers-logo.png"
              alt="CodeBreakers GCEK"
              width={72}
              height={72}
              className="size-[clamp(58px,6vw,76px)] object-contain"
              priority
            />
          </div>

          <p className="mt-0 mb-2 font-display text-[clamp(62px,8.2vw,108px)] leading-[0.84] font-bold tracking-[0.02em] text-fg-strong uppercase">
            CodeBreakers
          </p>

          <h1 className="mt-[18px] mb-0 max-w-[740px] [text-wrap:balance] text-[clamp(28px,3.3vw,44px)] leading-[1.08] font-bold tracking-[-0.025em] text-fg-strong">
            The premier coding and technical society of GCE
            Kalahandi.
          </h1>

          <p className="mx-auto mt-[18px] mb-0 max-w-[580px] [text-wrap:pretty] text-[17px] leading-[1.6] text-fg-secondary">
            An authentic, community-driven coding space focused on building
            together, learning together, and shipping real projects.
          </p>

          <div className="pointer-events-auto mt-[34px] flex flex-wrap justify-center gap-3">
            <a
              href={EXTERNAL_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-btn-primary px-6 py-3.5 text-[14.5px] font-bold whitespace-nowrap text-btn-primary-ink hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              Join the community
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <Link
              href="/events"
              className="inline-flex items-center gap-2.5 border border-border-input bg-[color-mix(in_srgb,var(--surface)_48%,transparent)] px-6 py-3.5 text-[14.5px] font-semibold whitespace-nowrap text-fg-strong backdrop-blur-[8px] hover:border-primary hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              Explore events
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
