"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Scroll choreography wrapper for the event archive pages.
 *
 * Opt in from markup:
 *  - `data-hero-item`  → staggered hero entrance (runs immediately)
 *  - `data-wipe`       → display heading clipped in on scroll
 *  - `data-rise`       → batched fade/rise reveal (ScrollTrigger.batch)
 *  - `data-parallax=n` → scrubbed vertical parallax + subtle zoom
 *  - `data-media-reveal` → framed media unclips as it enters
 *
 * Everything only animates when the visitor accepts motion; the markup is
 * fully visible by default so SSR/no-JS/reduced-motion stay intact.
 */
export default function ScrollStage({ children, className = "" }: Props) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useLenis(() => {
    ScrollTrigger.update();
  });

  /* Recalculate once fonts + the initial image payload settle in. */
  useEffect(() => {
    let active = true;
    const refresh = () => {
      if (active) ScrollTrigger.refresh();
    };
    const rafId = requestAnimationFrame(refresh);
    void document.fonts?.ready?.then(refresh);
    const onLoad = () => refresh();
    window.addEventListener("load", onLoad);
    const settle = window.setTimeout(refresh, 900);
    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(settle);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* ── Hero entrance ─────────────────────────────────────────── */
        const heroItems = gsap.utils.toArray<HTMLElement>(
          "[data-hero-item]",
          scope,
        );
        if (heroItems.length > 0) {
          gsap.set(heroItems, { opacity: 0, y: 28 });
          gsap.to(heroItems, {
            opacity: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: "power3.out",
            delay: 0.12,
            overwrite: true,
          });
        }

        /* ── Display headings wipe in ──────────────────────────────── */
        gsap.utils.toArray<HTMLElement>("[data-wipe]", scope).forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.15,
              ease: "expo.out",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
                /* After the pinned gallery, so pin spacing is already applied */
                refreshPriority: 2,
              },
            },
          );
        });

        /* ── Batched card / row reveals ────────────────────────────── */
        const riseItems = gsap.utils.toArray<HTMLElement>(
          "[data-rise]",
          scope,
        );
        if (riseItems.length > 0) {
          gsap.set(riseItems, { opacity: 0, y: 32 });
          const batchTriggers = ScrollTrigger.batch(riseItems, {
            start: "top 92%",
            interval: 0.08,
            batchMax: 6,
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.08,
                ease: "power3.out",
                overwrite: true,
              }),
          });
          /* Refresh after the pinned gallery has applied its pin spacing */
          batchTriggers.forEach((trigger) => {
            trigger.vars.refreshPriority = 2;
          });
        }

        /* ── Scrubbed image / glow parallax ────────────────────────── */
        gsap.utils
          .toArray<HTMLElement>("[data-parallax]", scope)
          .forEach((layer) => {
            const strength = Number(layer.dataset.parallax) || 8;
            gsap.fromTo(
              layer,
              { yPercent: -strength, scale: 1.12 },
              {
                yPercent: strength,
                scale: 1.04,
                ease: "none",
                scrollTrigger: {
                  trigger: layer.parentElement ?? layer,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                  refreshPriority: 2,
                },
              },
            );
          });

        /* ── Framed media clip reveal ──────────────────────────────── */
        gsap.utils
          .toArray<HTMLElement>("[data-media-reveal]", scope)
          .forEach((frame) => {
            gsap.fromTo(
              frame,
              { clipPath: "inset(10% 10% 10% 10%)", scale: 1.04 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                duration: 1.2,
                ease: "expo.out",
                scrollTrigger: {
                  trigger: frame,
                  start: "top 92%",
                  once: true,
                  refreshPriority: 2,
                },
              },
            );
          });

        /* ── Safety net: never leave content hidden above the fold ── */
        const catchUp = () => {
          const cutoff = window.innerHeight * 0.92;
          gsap.utils
            .toArray<HTMLElement>("[data-rise]", scope)
            .forEach((el) => {
              if (el.getBoundingClientRect().top > cutoff) return;
              if (Number(getComputedStyle(el).opacity) >= 1) return;
              gsap.to(el, {
                opacity: 1,
                y: 0,
                duration: 0.4,
                ease: "power2.out",
                overwrite: true,
              });
            });
          gsap.utils
            .toArray<HTMLElement>("[data-wipe]", scope)
            .forEach((el) => {
              if (el.getBoundingClientRect().top > cutoff) return;
              gsap.set(el, { clipPath: "inset(0 0% 0 0)" });
            });
        };

        ScrollTrigger.addEventListener("refresh", catchUp);
        const settle = window.setTimeout(catchUp, 1400);
        window.addEventListener("load", catchUp);
        /* Throttled background tabs can start a reveal without painting it */
        const onVisible = () => {
          if (document.visibilityState === "visible") catchUp();
        };
        document.addEventListener("visibilitychange", onVisible);

        return () => {
          window.clearTimeout(settle);
          window.removeEventListener("load", catchUp);
          document.removeEventListener("visibilitychange", onVisible);
          ScrollTrigger.removeEventListener("refresh", catchUp);
        };
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}
