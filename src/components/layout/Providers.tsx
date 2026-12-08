"use client";

import { useEffect, useRef } from "react";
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
  touchMultiplier: 1.4,
  syncTouch: false,
  autoRaf: true,
  anchors: { offset: -86 },
  allowNestedScroll: true,
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
  autoToggle: true,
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

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <LenisController />
      <ToastProvider>
        <CommandConsoleProvider>
          {children}
          <ConsentBanner />
        </CommandConsoleProvider>
      </ToastProvider>
    </ReactLenis>
  );
}
