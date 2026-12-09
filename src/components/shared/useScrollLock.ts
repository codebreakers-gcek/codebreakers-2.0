"use client";

import { useEffect } from "react";

import { pauseLenis, resumeLenis } from "@/lib/lenis/lenisBridge";

// Reference-counted so nested overlays restore correctly
let lockCount = 0;
let previousBodyOverflow = "";
let previousHtmlOverflow = "";

function acquire() {
  if (lockCount === 0) {
    previousBodyOverflow = document.body.style.overflow;
    previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    pauseLenis();
  }
  lockCount += 1;
}

function release() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.body.style.overflow = previousBodyOverflow;
    document.documentElement.style.overflow = previousHtmlOverflow;
    resumeLenis();
  }
}

/** Locks body scroll while mounted, safe under nesting */
export function useScrollLock(active: boolean = true) {
  useEffect(() => {
    if (!active) return;
    acquire();
    return release;
  }, [active]);
}
