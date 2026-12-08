"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";

import { IconGithub } from "@/components/shared/Icons";
import Reveal from "@/components/public/Reveal";
import { projects as defaultProjects, type ProjectItem } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsShowcase({
  items = defaultProjects,
  embedded = false,
}: {
  items?: ProjectItem[];
  embedded?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef<HTMLSpanElement>(null);
  const activeLabelRef = useRef<HTMLSpanElement>(null);

  useLenis(() => {
    ScrollTrigger.update();
  });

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
  }, [items]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      /* ── DESKTOP: Pinned Horizontal Scroll + containerAnimation Parallax ── */
      mm.add("(min-width: 768px)", () => {
        const stage = stageRef.current;
        const track = trackRef.current;
        if (!stage || !track || items.length === 0) return;

        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - stage.clientWidth);

        if (getScrollDistance() <= 16) return;

        /* Top-level horizontal tween (ease: "none" required for containerAnimation) */
        const scrollTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            id: "projects-horizontal-pin",
            trigger: stage,
            pin: true,
            scrub: reduceMotion ? false : 0.85,
            start: "top top",
            end: () => `+=${Math.max(getScrollDistance(), 600)}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                items.length - 1,
                Math.max(0, Math.round(self.progress * (items.length - 1))),
              );
              const current = items[idx];
              if (activeIndexRef.current && current) {
                activeIndexRef.current.textContent = current.id;
              }
              if (activeLabelRef.current && current) {
                activeLabelRef.current.textContent = current.label;
              }
            },
          },
        });

        /* Scrubbed progress bar synced with the same pin distance */
        if (progressFillRef.current) {
          gsap.fromTo(
            progressFillRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                id: "projects-progress-bar",
                trigger: stage,
                start: "top top",
                end: () => `+=${Math.max(getScrollDistance(), 600)}`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        /* Per-card subtle uncropped zoom + bottom details entrance via containerAnimation */
        if (!reduceMotion) {
          const cards = gsap.utils.toArray<HTMLElement>(".proj-h-card");
          cards.forEach((card) => {
            const parallaxImg = card.querySelector<HTMLElement>(".proj-h-img");
            const meta = card.querySelector<HTMLElement>(".proj-h-meta");

            if (parallaxImg) {
              gsap.fromTo(
                parallaxImg,
                { scale: 0.96, opacity: 0.72 },
                {
                  scale: 1,
                  opacity: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: card,
                    containerAnimation: scrollTween,
                    start: "left right",
                    end: "center center",
                    scrub: true,
                  },
                },
              );
            }

            if (meta) {
              gsap.from(meta, {
                y: 18,
                opacity: 0.45,
                duration: 0.55,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: scrollTween,
                  start: "left 85%",
                  toggleActions: "play none none reverse",
                },
              });
            }
          });
        }
      });

      /* ── MOBILE: ScrollTrigger.batch() staggered vertical cards ── */
      mm.add("(max-width: 767px)", () => {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        if (reduceMotion) return;

        const mobileCards = gsap.utils.toArray<HTMLElement>(".mob-card");
        gsap.set(mobileCards, { opacity: 0, y: 40 });

        ScrollTrigger.batch(mobileCards, {
          interval: 0.1,
          batchMax: 3,
          start: "top 88%",
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              stagger: 0.1,
              duration: 0.65,
              ease: "power3.out",
              overwrite: true,
            }),
          onLeaveBack: (batch) =>
            gsap.to(batch, {
              opacity: 0,
              y: 36,
              stagger: 0.06,
              duration: 0.35,
              ease: "power2.in",
              overwrite: true,
            }),
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={
        embedded
          ? "relative z-[1] bg-transparent pt-6 text-fg-strong md:pt-8"
          : "bg-bg text-fg-strong"
      }
    >
      {embedded && (
        <div className="px-[clamp(1.25rem,4vw,40px)] pt-16 pb-2 md:hidden">
          <Reveal className="group/head flex flex-wrap items-end justify-between gap-6 border-b border-border pb-[26px]">
            <div>
              <p className="mt-0 mb-3.5 font-mono text-[11px] font-normal tracking-[0.18em] text-brand-sky uppercase">
                Featured builds
              </p>
              <h2 className="m-0 font-display text-[clamp(34px,4vw,52px)] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-900 ease-[cubic-bezier(0.16,0.8,0.2,1)] group-data-[reveal=in]/head:[clip-path:inset(0_0_0_0)] motion-reduce:[clip-path:none] motion-reduce:transition-none">
                Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="font-mono text-[12px] font-normal tracking-[0.06em] text-muted uppercase hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
            >
              All projects →
            </Link>
          </Reveal>
        </div>
      )}
      {/* ══════════════ DESKTOP: PINNED HORIZONTAL STAGE ══════════════ */}
      <div className="hidden md:block">
        <div
          ref={stageRef}
          className={
            embedded
              ? "relative flex h-svh w-full flex-col justify-between overflow-hidden pt-16 pb-7 min-[1021px]:pt-[88px]"
              : "relative flex h-svh w-full flex-col justify-between overflow-hidden pt-[92px] pb-7"
          }
        >
          {/* Top HUD bar */}
          {embedded ? (
            <div className="flex flex-none flex-wrap items-end justify-between gap-6 px-[clamp(1.25rem,4vw,40px)]">
              <Reveal className="group/head flex w-full flex-wrap items-end justify-between gap-6 border-b border-border pb-[20px]">
                <div>
                  <p className="mt-0 mb-2.5 font-mono text-[11px] font-normal tracking-[0.18em] text-brand-sky uppercase">
                    Featured builds
                  </p>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h2 className="m-0 font-display text-[clamp(34px,4vw,52px)] leading-none font-bold tracking-[0.04em] text-fg-strong uppercase [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-900 ease-[cubic-bezier(0.16,0.8,0.2,1)] group-data-[reveal=in]/head:[clip-path:inset(0_0_0_0)] motion-reduce:[clip-path:none] motion-reduce:transition-none">
                      Projects
                    </h2>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                      ·{" "}
                      <span ref={activeLabelRef}>
                        {items[0]?.label ?? "Showcase"}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                    <span
                      ref={activeIndexRef}
                      className="font-semibold text-fg-strong"
                    >
                      {items[0]?.id ?? "01"}
                    </span>
                    <span>/</span>
                    <span>{String(items.length).padStart(2, "0")}</span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="h-[2px] w-28 overflow-hidden rounded-full bg-border"
                  >
                    <div
                      ref={progressFillRef}
                      className="h-full w-full origin-left bg-primary"
                      style={{ transform: "scaleX(0)" }}
                    />
                  </div>
                  <Link
                    href="/projects"
                    className="font-mono text-[12px] font-normal tracking-[0.06em] text-muted uppercase hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                  >
                    All projects →
                  </Link>
                </div>
              </Reveal>
            </div>
          ) : (
            <div className="flex flex-none items-center justify-between gap-6 border-b border-border px-[clamp(1.25rem,4vw,48px)] pb-4">
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10.5px] tracking-[0.28em] text-primary uppercase">
                  Featured Projects
                </span>
                <span className="h-3.5 w-px bg-border-input" aria-hidden="true" />
                <span
                  ref={activeLabelRef}
                  className="font-mono text-[11px] tracking-[0.14em] text-fg-secondary uppercase"
                >
                  {items[0]?.label ?? "Showcase"}
                </span>
              </div>

              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                  <span ref={activeIndexRef} className="font-semibold text-fg-strong">
                    {items[0]?.id ?? "01"}
                  </span>
                  <span>/</span>
                  <span>{String(items.length).padStart(2, "0")}</span>
                </div>
                <div
                  aria-hidden="true"
                  className="h-[2px] w-36 overflow-hidden rounded-full bg-border"
                >
                  <div
                    ref={progressFillRef}
                    className="h-full w-full origin-left bg-primary"
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
                  Scroll <ArrowRight className="h-3 w-3 text-primary" />
                </span>
              </div>
            </div>
          )}

          {/* Horizontal scrolling track */}
          <div className="flex flex-1 items-center overflow-hidden py-4">
            <div
              ref={trackRef}
              className="flex items-stretch gap-8 pr-[clamp(2.5rem,8vw,96px)] pl-[clamp(1.25rem,4vw,48px)] will-change-transform"
            >
              {/* Intro Title Column */}
              <div className="flex w-[min(320px,24vw)] shrink-0 flex-col justify-between border border-border bg-surface p-7 shadow-[var(--card-lift)]">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-primary uppercase">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Selected Works
                  </span>
                  <h2 className="mt-4 mb-0 font-display text-[clamp(2.6rem,3.4vw,3.9rem)] leading-[0.88] font-bold tracking-[0.02em] text-fg-strong uppercase">
                    Built for
                    <br />
                    real scale.
                  </h2>
                  <p className="mt-4 mb-0 text-[14px] leading-relaxed text-fg-secondary">
                    Scroll to glide through {items.length}{" "}
                    {items.length === 1 ? "project" : "shipped web platforms"},
                    AI study tools, campus systems, and mobile apps.
                  </p>
                </div>

                <div className="border-t border-border-light pt-4">
                  <Link
                    href="https://github.com/Gyanranjan-Priyam"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-fg-strong uppercase transition-colors hover:text-primary"
                  >
                    <IconGithub className="h-3.5 w-3.5" aria-hidden="true" />
                    View GitHub Profile
                    <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
                  </Link>
                </div>
              </div>

              {/* Project Cards: full uncropped image on top, text & details at bottom */}
              {items.map((p, i) => (
                <article
                  key={p.id}
                  className="proj-h-card group flex w-[min(560px,46vw)] shrink-0 flex-col overflow-hidden border border-border bg-surface shadow-[var(--card-lift)] transition-colors duration-200 hover:border-primary/45"
                >
                  {/* Full uncropped image */}
                  <div className="relative h-[clamp(210px,31svh,295px)] w-full overflow-hidden border-b border-border bg-[#0b101b] p-3 light:bg-[#eef4fc]">
                    <div className="proj-h-img relative size-full will-change-transform">
                      <Image
                        src={p.image}
                        alt={p.title.replace("\n", " ")}
                        fill
                        unoptimized
                        className="object-contain object-center"
                        sizes="(min-width: 768px) 46vw, 100vw"
                        priority={i === 0}
                      />
                    </div>
                  </div>

                  {/* Card details below image */}
                  <div className="proj-h-meta flex flex-1 flex-col justify-between gap-3.5 p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-[1.85rem] leading-none font-bold text-primary">
                          {p.id}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
                          {p.label}
                        </span>
                      </div>

                      <h2 className="mt-2.5 mb-2 font-display text-[clamp(1.6rem,2.1vw,2.15rem)] leading-[0.98] font-bold tracking-[0.02em] text-fg-strong uppercase">
                        {p.title.replace("\n", " ")}
                      </h2>

                      <p className="m-0 line-clamp-2 text-[13.5px] leading-relaxed text-fg-secondary">
                        {p.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {p.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-border-input bg-surface-secondary px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-fg-secondary uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 border-t border-border-light pt-3.5">
                      <Link
                        href={`/projects/${p.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-btn-primary bg-btn-primary px-4 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.18em] text-btn-primary-ink uppercase transition-colors hover:border-btn-primary-hover hover:bg-btn-primary-hover focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                      >
                        View Project
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      {p.github && (
                        <Link
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-border-input bg-surface-secondary px-4 py-1.5 font-mono text-[10.5px] tracking-[0.16em] text-fg-secondary uppercase transition-colors hover:border-primary hover:text-fg-strong focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                        >
                          <IconGithub className="h-3.5 w-3.5" aria-hidden="true" />
                          GitHub
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}

              {/* Closing Archive Card */}
              <div className="flex w-[min(320px,24vw)] shrink-0 flex-col items-start justify-between border border-dashed border-border-input bg-surface-secondary/55 p-7">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.24em] text-primary uppercase">
                    End of Showcase
                  </span>
                  <h2 className="mt-3 mb-2 font-display text-[2.25rem] leading-[0.94] font-bold text-fg-strong uppercase">
                    Explore more
                    <br />
                    repositories.
                  </h2>
                  <p className="m-0 text-[13.5px] leading-relaxed text-fg-secondary">
                    Source code, experiments, and institutional utilities are
                    maintained on GitHub.
                  </p>
                </div>

                <Link
                  href="https://github.com/Gyanranjan-Priyam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-btn-primary bg-btn-primary px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-btn-primary-ink uppercase transition-colors hover:border-btn-primary-hover hover:bg-btn-primary-hover"
                >
                  All Projects <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════ MOBILE: BATCHED SCROLL CARDS ══════════════ */}
      <div className="block md:hidden">
        {items.map((p) => (
          <div
            key={p.id}
            className="mob-card border-b border-border px-6 py-10"
          >
            <div
              className="relative mb-6 w-full overflow-hidden border border-border bg-[#0b101b] p-2.5 light:bg-[#eef4fc]"
              style={{ aspectRatio: "16/10" }}
            >
              <Image
                src={p.image}
                alt={p.title.replace("\n", " ")}
                fill
                unoptimized
                className="object-contain object-center"
                sizes="100vw"
              />
            </div>

            <div className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="m-0 font-display text-4xl leading-none font-bold text-primary">
                  {p.id}
                </p>
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
                  {p.label}
                </span>
              </div>

              <h2 className="m-0 font-display text-3xl leading-[0.98] font-bold text-fg-strong uppercase">
                {p.title.replace("\n", " ")}
              </h2>

              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border-input bg-surface-secondary px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.16em] text-fg-secondary uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="m-0 font-sans text-[13.5px] leading-relaxed text-fg-secondary">
                {p.description}
              </p>

              <div className="mt-1 flex flex-wrap items-center gap-3">
                <Link
                  href={`/projects/${p.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-btn-primary bg-btn-primary px-4 py-2 font-mono text-[10.5px] font-semibold tracking-[0.2em] text-btn-primary-ink uppercase transition-colors hover:bg-btn-primary-hover"
                >
                  View Project
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
                {p.github && (
                  <Link
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border-input bg-surface px-4 py-2 font-mono text-[10.5px] tracking-[0.2em] text-fg-secondary uppercase transition-colors hover:border-primary hover:text-fg-strong"
                  >
                    <IconGithub className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}

        <div className="flex items-center justify-center border-t border-border py-10">
          <Link
            href="https://github.com/Gyanranjan-Priyam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.32em] text-muted uppercase transition-colors duration-300 hover:text-primary"
          >
            See All Projects <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
