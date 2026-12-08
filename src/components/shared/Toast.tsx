"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export type ToastTone = "error" | "info" | "success" | "warning";

// How long each tone stays up (in ms)
const TONE_DURATIONS: Record<ToastTone, number> = {
  info: 4000,
  success: 4000,
  warning: 6000,
  error: 8000,
};

// Oldest toasts drop off once this many are stacked
const MAX_VISIBLE = 4;

interface ToastOptions {
  // Milliseconds on screen, 0 to keep it until dismissed
  duration?: number;
}

interface ToastRecord {
  id: number;
  message: string;
  tone: ToastTone;
  duration: number;
}

interface ToastApi {
  show: (message: string, tone: ToastTone, options?: ToastOptions) => void;
  info: (message: string, options?: ToastOptions) => void;
  success: (message: string, options?: ToastOptions) => void;
  warning: (message: string, options?: ToastOptions) => void;
  error: (message: string, options?: ToastOptions) => void;
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

export function useToast() {
  const value = useContext(ToastContext);
  if (!value) throw new Error("useToast must be used within its provider.");
  return value;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const show = useCallback(
    (message: string, tone: ToastTone, options?: ToastOptions) => {
      const trimmed = message.trim();
      if (!trimmed) return;
      const record: ToastRecord = {
        id: nextId.current++,
        message: trimmed,
        tone,
        duration: options?.duration ?? TONE_DURATIONS[tone],
      };
      setToasts((current) => [...current, record].slice(-MAX_VISIBLE));
    },
    [],
  );

  const api = useMemo<ToastApi>(
    () => ({
      show,
      dismiss,
      info: (message, options) => show(message, "info", options),
      success: (message, options) => show(message, "success", options),
      warning: (message, options) => show(message, "warning", options),
      error: (message, options) => show(message, "error", options),
    }),
    [dismiss, show],
  );

  return (
    <ToastContext value={api}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </ToastContext>
  );
}

function ToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: ToastRecord[];
  onDismiss: (id: number) => void;
}) {
  if (typeof document === "undefined" || toasts.length === 0) return null;

  return createPortal(
    <div className="pointer-events-none fixed right-6 bottom-6 z-[var(--z-toast)] flex w-[min(22rem,calc(100vw-3rem))] flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>,
    document.body,
  );
}

const TONE_BORDER_CLASSES: Record<ToastTone, string> = {
  info: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
};

const TONE_SURFACE_CLASSES: Record<ToastTone, string> = {
  info: "[background:linear-gradient(var(--accent-bg),var(--accent-bg))_padding-box,var(--surface)_padding-box]",
  success: "[background:linear-gradient(var(--success-bg),var(--success-bg))_padding-box,var(--surface)_padding-box]",
  warning: "[background:linear-gradient(var(--warning-bg),var(--warning-bg))_padding-box,var(--surface)_padding-box]",
  error: "[background:linear-gradient(var(--error-bg),var(--error-bg))_padding-box,var(--surface)_padding-box]",
};

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastRecord;
  onDismiss: (id: number) => void;
}) {
  const [paused, setPaused] = useState(false);
  const isError = toast.tone === "error";

  useEffect(() => {
    if (paused || toast.duration <= 0) return;
    const timer = setTimeout(() => onDismiss(toast.id), toast.duration);
    return () => clearTimeout(timer);
  }, [onDismiss, paused, toast.duration, toast.id]);

  return (
    <div
      className={`pointer-events-auto flex items-start gap-2.5 border border-border px-3.5 py-3 text-[0.8125rem] leading-[1.5] text-fg shadow-[0_8px_24px_var(--shadow-lg)] [animation:toastIn_0.18s_ease-out] motion-reduce:animate-none ${TONE_SURFACE_CLASSES[toast.tone]}`}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <span
        className={`min-h-5 w-[3px] shrink-0 self-stretch ${TONE_BORDER_CLASSES[toast.tone]}`}
        aria-hidden="true"
      />
      <span className="flex-1 [overflow-wrap:anywhere]">{toast.message}</span>
      <button
        type="button"
        className="mt-0.5 inline-flex shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-muted transition-colors duration-150 hover:text-fg-strong focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-2"
        aria-label="Dismiss notification"
        onClick={() => onDismiss(toast.id)}
      >
        <X size={14} />
      </button>
    </div>
  );
}
