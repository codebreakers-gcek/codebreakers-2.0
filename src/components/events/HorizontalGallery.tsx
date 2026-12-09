"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { ArrowRight } from "lucide-react";

import CompatibleImage from "@/components/shared/CompatibleImage";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Props = {
  images: string[];
  title: string;
  label?: string;
  eventTitle: string;
};

/**
 * Desktop: pinned horizontal photo archive driven by vertical scroll
 * (ease: "none" + containerAnimation for per-card parallax).
 * Mobile / reduced motion: a plain responsive masonry grid.
 */
export default function HorizontalGallery({
  images,
  title,
  label = "Archive",
  eventTitle,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const total = String(images.length).padStart(2, "0");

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
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px)", () => {
        const stage = stageRef.current;
        const track = trackRef.current;
        if (!stage || !track || images.length === 0) return;

        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        const distance = () =>
          Math.max(0, track.scrollWidth - stage.clientWidth);

        if (distance() <= 16) return;

        /* Horizontal track: ease MUST be "none" for containerAnimation sync */
        const scrollTween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            id: "event-gallery-pin",
            trigger: stage,
            pin: true,
            pinSpacing: true,
            start: "top 78px",
            end: () => `+=${Math.max(distance() * 0.68, 560)}`,
            scrub: reduce ? false : 0.7,
            invalidateOnRefresh: true,
            /* Refresh after the page-level triggers so pin spacing is right */
            refreshPriority: 1,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
              }
              if (counterRef.current) {
                const active = Math.min(
                  images.length,
                  Math.max(
                    1,
                    Math.round(self.progress * (images.length - 1)) + 1,
                  ),
                );
                counterRef.current.textContent = String(active).padStart(2, "0");
              }
            },
          },
        });

        if (reduce) return;

        /* Per-card image drift tied to the horizontal tween */
        gsap.utils
          .toArray<HTMLElement>("[data-gallery-card]", track)
          .forEach((card) => {
            const image = card.querySelector<HTMLElement>(
              "[data-gallery-img]",
            );
            if (!image) return;
            gsap.fromTo(
              image,
              { xPercent: 5, scale: 1.16 },
              {
                xPercent: -5,
                scale: 1.04,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: scrollTween,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              },
            );
          });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [images.length] },
  );

  if (images.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className="relative border-b border-border"
      aria-labelledby="event-gallery-title"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-[clamp(1.25rem,4vw,40px)] pt-[clamp(56px,8vw,96px)] pb-7">
        <div>
          <p className="mt-0 mb-3 font-mono text-[10px] font-normal tracking-[0.2em] text-[var(--accent,var(--primary))] uppercase">
            {label}
          </p>
          <h2
            id="event-gallery-title"
            className="m-0 font-display text-[clamp(36px,5vw,64px)] leading-[0.88] font-bold tracking-[0.02em] text-fg-strong uppercase"
          >
            {title}
          </h2>
        </div>

        <div className="flex flex-col items-start gap-3 min-[900px]:items-end">
          <div className="hidden flex-col items-end gap-3 min-[900px]:flex">
            <div className="flex items-baseline gap-2 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              <span ref={counterRef} className="font-semibold text-fg-strong">
                01
              </span>
              <span>/</span>
              <span>{total}</span>
            </div>
            <div
              aria-hidden="true"
              className="h-[2px] w-36 overflow-hidden rounded-full bg-border"
            >
              <div
                ref={progressRef}
                className="h-full w-full origin-left bg-[var(--accent,var(--primary))]"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              Scroll the archive
              <ArrowRight size={12} className="text-[var(--accent)]" />
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-muted uppercase min-[900px]:hidden">
            {total} archived photos
            <ArrowRight size={12} className="text-[var(--accent)]" />
          </span>
        </div>
      </div>

      {/* ── DESKTOP: pinned horizontal track ───────────────────────── */}
      <div className="hidden min-[900px]:block">
        <div
          ref={stageRef}
          className="relative flex h-[calc(100svh-78px)] w-full items-center overflow-hidden border-t border-border"
        >
          <div
            ref={trackRef}
            className="flex w-max items-center gap-5 py-8 pr-[clamp(1.25rem,4vw,40px)] pl-[clamp(1.25rem,4vw,40px)] will-change-transform"
          >
            {images.map((imageUrl, index) => (
              <figure
                key={`${imageUrl}-${index}`}
                data-gallery-card
                className="group relative h-[min(60svh,540px)] w-[min(78vw,820px)] shrink-0 overflow-hidden border border-border bg-surface-secondary"
              >
                <CompatibleImage
                  src={imageUrl}
                  alt={`${eventTitle} archive photo ${index + 1}`}
                  width={1000}
                  height={750}
                  data-gallery-img=""
                  sizes="(min-width: 900px) 55vw, 100vw"
                  className="size-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-white/80 uppercase">
                    {eventTitle}
                  </span>
                  <span className="font-display text-[22px] leading-none font-bold tracking-[0.08em] text-white/90">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            ))}

            <div className="flex w-[300px] shrink-0 flex-col justify-center gap-4 border border-dashed border-border-input bg-surface-secondary/60 p-8">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--accent,var(--primary))] uppercase">
                End of archive
              </span>
              <p className="m-0 font-display text-[clamp(26px,2.4vw,38px)] leading-[0.94] font-bold tracking-[0.02em] text-fg-strong uppercase">
                {total} moments
                <br />
                on record.
              </p>
              <p className="m-0 text-[13px] leading-[1.6] text-fg-secondary">
                Every build, pitch, and late-night sprint captured across our
                editions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── MOBILE: stacked grid ──────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-3 px-[clamp(1.25rem,4vw,40px)] py-7 min-[900px]:hidden max-[520px]:grid-cols-1">
        {images.map((imageUrl, index) => (
          <figure
            key={`${imageUrl}-${index}`}
            className="group relative aspect-[4/3] overflow-hidden border border-border bg-surface-secondary"
          >
            <CompatibleImage
              src={imageUrl}
              alt={`${eventTitle} archive photo ${index + 1}`}
              width={640}
              height={480}
              sizes="(max-width: 520px) 100vw, 50vw"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.05] motion-reduce:transition-none"
            />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-3">
              <span className="font-mono text-[9px] tracking-[0.16em] text-white/80 uppercase">
                {String(index + 1).padStart(2, "0")} / {total}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
