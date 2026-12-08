"use client";

import { type ReactNode, useRef } from "react";
import clsx from "clsx";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import SplitType from "split-type";
import { useShallow } from "zustand/react/shallow";

import { useDemoStore } from "@/lib/stores/demoStore";

gsap.registerPlugin(ScrollTrigger);

export interface ScatterRevealProps {
  /** The quote text / JSX rendered inside the sticky heading */
  quote: ReactNode;
  /** Extra className(s) for the sticky heading */
  quoteClass?: string;
  /** Content that appears from behind once scatter reaches 75% progress */
  children?: ReactNode;
  /** Extra className(s) for the revealed content wrapper section */
  contentClass?: string;
}

/**
 * ScatterReveal
 *
 * Wraps a full-screen sticky quote that scatters in 3D space on scroll
 * (assembled -> scattered), then fades in the children section from behind
 * once the scatter reaches 75% progress.
 */
export default function ScatterReveal({
  quote,
  quoteClass,
  children,
  contentClass,
}: ScatterRevealProps) {
  const quoteWrapperRef = useRef<HTMLElement>(null);
  const quoteTextRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hasChildren = Boolean(children);

  const [isLoading] = useDemoStore(useShallow((state) => [state.isLoading]));

  useLenis(() => {
    ScrollTrigger.update();
  });

  useGSAP(
    () => {
      if (isLoading || !quoteTextRef.current || !quoteWrapperRef.current) {
        return;
      }

      const wrapper = quoteWrapperRef.current;
      const textEl = quoteTextRef.current;
      const contentEl = contentRef.current;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const splitted = new SplitType(textEl, { types: "words" });
      const words = splitted.words ?? [];

      if (contentEl && hasChildren) {
        gsap.set(contentEl, {
          opacity: reduceMotion ? 1 : 0,
          pointerEvents: reduceMotion ? "auto" : "none",
        });
      }

      if (!reduceMotion && words.length > 0) {
        gsap.set(words, { display: "inline-block" });
        /* Top-level ScrollTrigger tween (assembled -> scattered) */
        gsap.fromTo(
          words,
          {
            willChange: "opacity, transform",
            opacity: 1,
            z: 0,
            xPercent: 0,
            yPercent: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
          },
          {
            opacity: 0,
            z: () => gsap.utils.random(500, 950),
            xPercent: () => gsap.utils.random(-100, 100),
            yPercent: () => gsap.utils.random(-10, 10),
            rotationX: () => gsap.utils.random(-90, 90),
            scale: () => gsap.utils.random(0.4, 0.8),
            ease: "expo",
            scrollTrigger: {
              id: "scatter-reveal-words",
              trigger: wrapper,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              invalidateOnRefresh: true,
            },
            stagger: {
              each: 0.006,
              from: "random",
            },
          },
        );
      }

      /* Fade in children from 75% scatter progress */
      if (hasChildren && contentEl && !reduceMotion) {
        ScrollTrigger.create({
          id: "scatter-reveal-content",
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const opacity = p >= 0.75 ? Math.min(1, (p - 0.75) / 0.25) : 0;
            gsap.set(contentEl, {
              opacity,
              pointerEvents: opacity > 0.15 ? "auto" : "none",
            });
          },
        });
      }

      ScrollTrigger.refresh();

      return () => {
        splitted.revert();
      };
    },
    { scope: quoteWrapperRef, dependencies: [isLoading, hasChildren], revertOnUpdate: true },
  );

  return (
    <>
      {/* Scatter hero — sits above content (z-index 2) while words disperse */}
      <section
        ref={quoteWrapperRef}
        className="pointer-events-none relative z-[2] h-[200svh] w-full"
      >
        <h3
          className={clsx(
            "sticky top-0 m-0 flex min-h-[100svh] w-full flex-col items-center justify-center px-[clamp(1.25rem,4vw,40px)] text-center",
            quoteClass,
          )}
        >
          <div
            ref={quoteTextRef}
            className="w-full [perspective:1000px] md:w-[63%]"
          >
            {quote}
          </div>
        </h3>
      </section>

      {/* Content — revealed from behind at 75% scatter progress */}
      {children && (
        <div
          ref={contentRef}
          className={clsx(
            "relative z-[1] -mt-[100svh] bg-bg",
            contentClass,
          )}
        >
          {children}
        </div>
      )}
    </>
  );
}
