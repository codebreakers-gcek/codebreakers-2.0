"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useFocusTrap } from "./useFocusTrap";
import { useScrollLock } from "./useScrollLock";
import { useEscapeLayer } from "./overlayStack";

interface SheetProps {
  label: string;
  accent?: string;
  children: ReactNode;
  onClose: () => void;
  footer?: ReactNode;
  maxWidth?: number;
  className?: string;
}

export default function Sheet({
  label,
  accent,
  children,
  onClose,
  footer,
  maxWidth = 1120,
  className = "",
}: SheetProps) {
  const labelId = useId();
  const reduceMotion = useReducedMotion() ?? false;
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(panelRef);
  useScrollLock();
  useEscapeLayer(true, onClose);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  return createPortal(
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="fixed inset-0 z-[var(--z-overlay)] flex items-center justify-center bg-overlay px-6 py-[5vh] backdrop-blur-[10px]"
      onMouseDown={onClose}
    >
      <motion.div
        ref={panelRef}
        data-lenis-prevent
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className={cn(
          "relative max-h-[90vh] w-full overflow-y-auto border border-border-input bg-surface-secondary shadow-[var(--modal-shadow)]",
          className,
        )}
        style={{ maxWidth }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelId}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <span id={labelId} className="sr-only">
          {label}
        </span>
        <div
          className="h-[3px] bg-primary"
          style={accent ? { background: accent } : undefined}
        />
        <button
          ref={closeRef}
          type="button"
          className="absolute top-[18px] right-[18px] z-[2] flex cursor-pointer items-center justify-center border border-border-input bg-bg p-2 text-muted transition-colors duration-200 hover:border-danger hover:text-danger focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2 pointer-coarse:min-h-[44px] pointer-coarse:min-w-[44px]"
          aria-label={`Close ${label}`}
          onClick={onClose}
        >
          <X size={16} />
        </button>
        <div className="flex flex-col">{children}</div>
        {footer && (
          <div className="flex flex-wrap items-center gap-2.5 border-t border-border-light px-[clamp(28px,3.4vw,52px)] py-[18px]">
            {footer}
          </div>
        )}
      </motion.div>
    </motion.div>,
    document.body,
  );
}
