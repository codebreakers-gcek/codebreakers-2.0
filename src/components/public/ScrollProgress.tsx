"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";

/** Spectrum hairline across viewport top synchronized with Lenis scroll progress */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useLenis((lenis) => {
    const node = ref.current;
    if (!node) return;
    const ratio = Number.isFinite(lenis.progress)
      ? Math.min(1, Math.max(0, lenis.progress))
      : 0;
    node.style.transform = `scaleX(${ratio.toFixed(4)})`;
  });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio =
      max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    node.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 right-0 left-0 z-[var(--z-progress)] h-[2px]"
      aria-hidden="true"
    >
      <div
        ref={ref}
        className="h-full w-full origin-left scale-x-0 [background:var(--spectrum-gradient)] will-change-transform"
      />
    </div>
  );
}
