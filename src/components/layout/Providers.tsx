"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";

import { registerLenis } from "@/lib/lenis/lenisBridge";
import { useThemeStore } from "@/lib/stores/theme";

import { CommandConsoleProvider } from "@/components/atlas/CommandConsole";
import ConsentBanner from "@/components/legal/ConsentBanner";
import { ToastProvider } from "@/components/shared/Toast";

const LENIS_OPTIONS = {
  lerp: 0.09,
  smoothWheel: true,
  wheelMultiplier: 0.95,
  autoRaf: true,
  anchors: { offset: -86 },
  allowNestedScroll: true,
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
};

function LenisController() {
  const lenis = useLenis();
  const pathname = usePathname();
  const initialMount = useRef(true);

  useEffect(() => {
    registerLenis(lenis ?? null);
    return () => registerLenis(null);
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;

    let rafId = 0;
    const ro = new ResizeObserver(() => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        lenis.resize();
      });
    });

    ro.observe(document.body);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [lenis]);

  useEffect(() => {
    if (initialMount.current) {
      initialMount.current = false;
      return;
    }
    if (!lenis) return;

    lenis.resize();
    const hash = window.location.hash;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        lenis.scrollTo(target, { offset: -86 });
        return;
      }
    }
    lenis.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return null;
}

function NativeScrollController() {
  const pathname = usePathname();
  const initialMount = useRef(true);

  useEffect(() => {
    if (initialMount.current) {
      initialMount.current = false;
      return;
    }
    const hash = window.location.hash;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = useThemeStore((s) => s.theme);
  const [useSmoothScroll, setUseSmoothScroll] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const isCoarsePointer =
      window.matchMedia?.("(pointer: coarse)").matches ?? false;
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    setUseSmoothScroll(!isCoarsePointer && !prefersReduced);
  }, []);

  const content = (
    <ToastProvider>
      <CommandConsoleProvider>
        {children}
        <ConsentBanner />
      </CommandConsoleProvider>
    </ToastProvider>
  );

  if (!useSmoothScroll) {
    return (
      <>
        <NativeScrollController />
        {content}
      </>
    );
  }

  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <LenisController />
      {content}
    </ReactLenis>
  );
}
