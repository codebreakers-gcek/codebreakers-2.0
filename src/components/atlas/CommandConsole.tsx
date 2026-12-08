"use client";

import {
  createContext,
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Command,
  History,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import { atlasCatalog, type AtlasCatalogItem } from "@/lib/atlas/catalog";
import { parseAtlasQuery } from "@/lib/atlas/query";
import type { AtlasResultKind } from "@/lib/constants";
import type { AtlasResult } from "@/lib/atlas/types";
import { useThemeStore } from "@/lib/stores/theme";

import { cn } from "@/lib/utils";
import { useScrollLock } from "@/components/shared/useScrollLock";
import { useEscapeLayer } from "@/components/shared/overlayStack";

type ConsoleContextValue = { open: () => void };
const ConsoleContext = createContext<ConsoleContextValue | null>(null);
const RECENTS_KEY = "cb:atlas:recents";

const KIND_LABELS: Record<AtlasResultKind, string> = {
  route: "Pages",
  command: "Commands",
  domain: "Domains",
  event: "Events",
  team: "Team",
  faq: "FAQs",
};

const KIND_ACCENTS: Record<AtlasResultKind, string> = {
  route: "var(--brand-sky)",
  command: "var(--primary)",
  domain: "var(--brand-violet)",
  event: "var(--brand-red)",
  team: "var(--brand-ember)",
  faq: "var(--brand-lime-tint)",
};

const FILTER_EXAMPLES = [
  "type:event",
  "type:team",
  "type:domain",
  "type:faq",
  "status:Active",
];

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}

function readRecents(): AtlasResult[] {
  try {
    const raw = sessionStorage.getItem(RECENTS_KEY);
    const value: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(value) ? (value as AtlasResult[]).slice(0, 8) : [];
  } catch {
    return [];
  }
}

function saveRecent(item: AtlasResult) {
  const { icon: _icon, ...serializableItem } = item as AtlasCatalogItem;
  void _icon;
  const next = [
    serializableItem,
    ...readRecents().filter(
      (recent) => recent.id !== item.id || recent.kind !== item.kind,
    ),
  ].slice(0, 8);
  sessionStorage.setItem(RECENTS_KEY, JSON.stringify(next));
}

export function useCommandConsole() {
  const value = useContext(ConsoleContext);
  if (!value)
    throw new Error("useCommandConsole must be used within its provider.");
  return value;
}

export function CommandConsoleProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { theme, toggleTheme } = useThemeStore();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [recents, setRecents] = useState<AtlasResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const consoleRef = useRef<HTMLElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useScrollLock(open);

  const catalog = useMemo(() => atlasCatalog({ theme }), [theme]);

  const show = useCallback(() => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setOpen(true);
    setQuery("");
    setActive(0);
    setRecents(readRecents());
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const clearRecents = useCallback(() => {
    sessionStorage.removeItem(RECENTS_KEY);
    setRecents([]);
  }, []);

  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        if (isEditable(event.target)) return;
        event.preventDefault();
        if (open) close();
        else show();
      }
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [close, open, show]);

  useEscapeLayer(open, close);

  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  const parsed = useMemo(
    () => parseAtlasQuery(query.replace(/^[>/]\s*/, "")),
    [query],
  );

  const results = useMemo(() => {
    if (!query.trim()) {
      return recents.length ? recents : catalog.slice(0, 10);
    }
    if (query.startsWith("?")) return [];

    const needle = parsed.text.toLowerCase();
    const mode = query.startsWith(">")
      ? "command"
      : query.startsWith("/")
        ? "route"
        : null;

    return catalog
      .filter((item) => !mode || item.kind === mode)
      .filter(
        (item) =>
          parsed.filters.kinds.length === 0 ||
          parsed.filters.kinds.includes(item.kind),
      )
      .filter((item) => {
        if (
          parsed.filters.status &&
          item.status?.toLowerCase() !== parsed.filters.status.toLowerCase()
        ) {
          return false;
        }
        if (
          parsed.filters.tag &&
          !item.tags?.some((t) =>
            t.toLowerCase().includes(parsed.filters.tag!.toLowerCase()),
          )
        ) {
          return false;
        }
        if (!needle) return true;
        return (
          item.title.toLowerCase().includes(needle) ||
          item.description.toLowerCase().includes(needle) ||
          item.matchReason.toLowerCase().includes(needle) ||
          (item.tags?.some((t) => t.toLowerCase().includes(needle)) ?? false)
        );
      })
      .map((item) => {
        const lowerTitle = item.title.toLowerCase();
        const boost = !needle
          ? item.score
          : lowerTitle === needle
            ? 100
            : lowerTitle.startsWith(needle)
              ? 95
              : lowerTitle.includes(needle)
                ? 85
                : 65;
        return { ...item, score: boost };
      })
      .sort((a, b) => b.score - a.score);
  }, [catalog, parsed, query, recents]);

  const selected = results[Math.min(active, Math.max(0, results.length - 1))];

  useEffect(() => {
    const list = resultsRef.current;
    if (!list) return;
    const row = list.querySelectorAll<HTMLElement>("[data-atlas-row]")[active];
    if (!row) return;

    const rowBox = row.getBoundingClientRect();
    const listBox = list.getBoundingClientRect();
    const headroom = 34;
    if (rowBox.top < listBox.top + headroom) {
      list.scrollTop -= listBox.top + headroom - rowBox.top;
    } else if (rowBox.bottom > listBox.bottom) {
      list.scrollTop += rowBox.bottom - listBox.bottom;
    }
  }, [active, results.length]);

  const singlePane =
    !query.trim() ||
    query.startsWith("?") ||
    !selected ||
    selected.kind === "route" ||
    selected.kind === "command";

  const compact =
    query.startsWith("?") ||
    query.startsWith(">") ||
    query.startsWith("/") ||
    !selected;

  useEffect(() => setActive(0), [query]);

  const activate = useCallback(
    (item: AtlasResult, newTab = false) => {
      saveRecent(item);
      const command = item.actions?.find((action) => action.command)?.command;
      if (command === "toggle-theme") {
        toggleTheme();
      } else {
        const href =
          item.href ?? item.actions?.find((action) => action.href)?.href;
        if (!href) return;
        if (newTab || /^https?:\/\//.test(href)) {
          window.open(href, "_blank", "noopener,noreferrer");
        } else {
          router.push(href);
        }
      }
      close();
    },
    [close, router, toggleTheme],
  );

  function onKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => Math.min(value + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => Math.max(value - 1, 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(Math.max(0, results.length - 1));
    } else if (event.key === "Enter" && selected) {
      event.preventDefault();
      activate(selected, event.metaKey || event.ctrlKey);
    }
  }

  const context = useMemo(() => ({ open: show }), [show]);

  return (
    <ConsoleContext.Provider value={context}>
      {children}
      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              className="fixed inset-0 z-[var(--z-console)] flex items-start justify-center bg-overlay px-4 pt-[9vh] pb-4 backdrop-blur-[9px] max-[800px]:items-end max-[800px]:px-0 max-[800px]:pt-3 max-[800px]:pb-0"
              onMouseDown={close}
            >
              <section
                ref={consoleRef}
                className={cn(
                  "flex max-h-[min(78vh,calc(100vh-2rem))] w-[min(1020px,100%)] flex-col overflow-hidden border border-border-input bg-surface-secondary text-[0.875rem] text-fg shadow-[var(--modal-shadow)] max-[800px]:h-[calc(100dvh-0.75rem)] max-[800px]:max-h-none max-[800px]:w-full max-[800px]:rounded-none",
                  singlePane && "w-[min(720px,100%)]",
                  compact &&
                    "max-[800px]:h-auto max-[800px]:max-h-[calc(100dvh-0.75rem)]",
                )}
                role="dialog"
                aria-modal="true"
                aria-label="CodeBreakers Search"
                onMouseDown={(event) => event.stopPropagation()}
              >
                <div
                  className="h-[2px] flex-none [background:var(--spectrum-gradient)]"
                  aria-hidden="true"
                />
                <div className="flex min-h-[56px] items-center gap-[0.7rem] border-b border-border py-[0.65rem] pr-[0.8rem] pl-4">
                  <Search aria-hidden="true" size={19} />
                  <input
                    ref={inputRef}
                    className="min-w-0 flex-1 border-0 bg-transparent text-[1rem] leading-[1.5] text-fg-strong outline-none font-inherit"
                    role="combobox"
                    aria-expanded="true"
                    aria-controls="atlas-results"
                    aria-activedescendant={
                      selected
                        ? `atlas-${selected.kind}-${selected.id}`
                        : undefined
                    }
                    value={query}
                    onChange={(event) =>
                      setQuery(event.target.value.slice(0, 100))
                    }
                    onKeyDown={onKeyDown}
                    placeholder="Search CodeBreakers, or type ? for help"
                  />
                  <button
                    type="button"
                    className="grid size-[30px] cursor-pointer place-items-center rounded-none border-0 bg-transparent p-0 text-muted hover:bg-surface-hover hover:text-fg focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-1"
                    onClick={close}
                    aria-label="Close Search"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div
                  className={cn(
                    "grid min-h-0",
                    compact
                      ? "h-auto max-h-[min(360px,calc(100vh-11rem))] min-h-[88px] grid-rows-[minmax(0,1fr)] overflow-hidden max-[800px]:max-h-[min(360px,calc(100vh-6rem))] max-[800px]:flex-none"
                      : "h-[min(520px,calc(100vh-11rem))] max-[800px]:h-auto max-[800px]:flex-1",
                    singlePane
                      ? "grid-cols-1 max-[800px]:grid-cols-1 max-[800px]:grid-rows-[minmax(0,1fr)]"
                      : "grid-cols-[minmax(310px,0.9fr)_minmax(390px,1.1fr)] max-[800px]:grid-cols-1 max-[800px]:grid-rows-[minmax(210px,43%)_minmax(0,57%)] max-[800px]:overflow-hidden",
                  )}
                >
                  <div
                    ref={resultsRef}
                    data-lenis-prevent
                    className={cn(
                      "min-h-0 overflow-y-auto px-[0.55rem] pt-0 pb-[0.55rem]",
                      !singlePane &&
                        "border-r border-border max-[800px]:border-r-0 max-[800px]:border-b",
                    )}
                    id="atlas-results"
                    role="listbox"
                    aria-label="Search results"
                  >
                    {!query.trim() && recents.length > 0 && (
                      <div className="sticky top-0 z-[2] m-0 flex items-center justify-between gap-[0.35rem] bg-surface-secondary px-[0.65rem] pt-3 pb-2 font-mono text-[11px] leading-[1.25] font-normal tracking-[0.12em] text-muted uppercase">
                        <span className="inline-flex items-center gap-[0.35rem]">
                          <History aria-hidden="true" size={13} /> Recent
                        </span>
                        <button
                          type="button"
                          className="cursor-pointer rounded-none border-0 bg-transparent px-[0.35rem] py-[0.15rem] font-inherit text-[0.72rem] leading-[1.35] tracking-normal text-muted normal-case hover:bg-surface-hover hover:text-fg focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-1"
                          onClick={clearRecents}
                          aria-label="Clear recent items"
                        >
                          Clear
                        </button>
                      </div>
                    )}
                    {query.startsWith("?") ? (
                      <div className="px-6 py-[1.35rem] max-[800px]:p-5">
                        <p className="mt-[0.45rem] mb-0 leading-[1.55] text-muted">
                          Jump to pages, events, team members, or domains.
                        </p>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                          <div>
                            <h3 className="mb-2 font-mono text-[11px] font-normal tracking-[0.08em] text-fg-strong uppercase">
                              Prefixes
                            </h3>
                            <ul className="space-y-1.5 text-[13px] text-muted [&_code]:font-mono [&_code]:text-[0.8rem] [&_code]:text-fg-strong">
                              <li>
                                <code>&gt;</code> Commands
                              </li>
                              <li>
                                <code>/</code> Pages
                              </li>
                              <li>
                                <code>?</code> Search tips
                              </li>
                            </ul>
                          </div>
                          <div>
                            <h3 className="mb-2 font-mono text-[11px] font-normal tracking-[0.08em] text-fg-strong uppercase">
                              Try filtering
                            </h3>
                            <div className="mt-2 flex flex-wrap gap-[0.4rem]">
                              {FILTER_EXAMPLES.map((example) => (
                                <button
                                  key={example}
                                  type="button"
                                  className="cursor-pointer rounded-none border border-border bg-bg-secondary px-[0.6rem] py-[0.3rem] font-mono text-[0.72rem] leading-[1.35] text-fg hover:border-muted-light hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-1"
                                  onClick={() => setQuery(`${example} `)}
                                >
                                  {example}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : results.length ? (
                      results.map((item, index) => {
                        const catalogItem = catalog.find(
                          (candidate) =>
                            candidate.id === item.id &&
                            candidate.kind === item.kind,
                        );
                        const Icon = catalogItem?.icon ?? Sparkles;
                        return (
                          <Fragment key={`${item.kind}:${item.id}`}>
                            {(index === 0 ||
                              results[index - 1].kind !== item.kind) && (
                              <p className="sticky top-0 z-[2] m-0 flex items-center gap-[0.35rem] bg-surface-secondary px-[0.65rem] pt-3 pb-2 font-mono text-[11px] leading-[1.25] font-normal tracking-[0.12em] text-muted uppercase">
                                {KIND_LABELS[item.kind]}
                              </p>
                            )}
                            <button
                              id={`atlas-${item.kind}-${item.id}`}
                              data-atlas-row=""
                              type="button"
                              role="option"
                              aria-selected={index === active}
                              style={
                                {
                                  "--kind": KIND_ACCENTS[item.kind],
                                } as CSSProperties
                              }
                              className={cn(
                                "grid min-h-[54px] w-full cursor-pointer grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-[0.65rem] border-0 border-l-2 px-[0.65rem] py-[0.55rem] text-left text-fg [&>svg:first-child]:justify-self-center [&>svg:first-child]:text-[var(--kind,var(--muted))]",
                                index === active
                                  ? "border-l-[var(--kind,var(--primary))] bg-surface-hover"
                                  : "border-l-transparent bg-transparent",
                              )}
                              onMouseEnter={() => setActive(index)}
                              onClick={() => activate(item)}
                            >
                              <Icon aria-hidden="true" size={17} />
                              <span className="grid min-w-0 gap-[0.05rem]">
                                <strong className="truncate text-[0.875rem] leading-[1.4] text-fg-strong">
                                  {item.title}
                                </strong>
                                <small className="truncate text-[0.75rem] leading-[1.35] text-muted">
                                  {item.matchReason}
                                </small>
                              </span>
                            </button>
                          </Fragment>
                        );
                      })
                    ) : (
                      <p className="m-0 px-[1.1rem] py-5 leading-[1.5] text-muted">
                        No matching pages, events, or members found.
                      </p>
                    )}
                  </div>
                  <aside
                    data-lenis-prevent
                    className={cn(
                      "min-h-0 overflow-y-auto p-6 max-[800px]:p-5",
                      singlePane && "hidden",
                    )}
                    aria-live="polite"
                  >
                    {selected ? (
                      <>
                        <div className="flex justify-between gap-2 text-[0.75rem] leading-[1.35] tracking-[0.05em] text-muted uppercase">
                          <span>{KIND_LABELS[selected.kind]}</span>
                        </div>
                        <h2 className="mt-[0.45rem] mb-0 font-sans text-[1.4rem] leading-[1.25] font-bold text-fg-strong">
                          {selected.title}
                        </h2>
                        <p className="mt-3 mb-0 leading-[1.55] text-muted">
                          {selected.description}
                        </p>
                        {selected.tags?.length ? (
                          <div className="mt-[0.45rem] flex flex-wrap gap-[0.4rem]">
                            {selected.tags.slice(0, 5).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-none border border-border px-[0.55rem] py-[0.22rem] text-[0.75rem] leading-[1.35]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                        {(selected.href || selected.actions?.length) && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            <button
                              className="m-0 inline-flex cursor-pointer items-center gap-[0.4rem] rounded-none border-0 bg-primary px-[0.8rem] py-[0.55rem] font-inherit text-[0.8125rem] leading-[1.3] font-semibold text-[var(--fg-on-emphasis)]"
                              type="button"
                              onClick={() => activate(selected)}
                            >
                              Open <ArrowRight size={15} />
                            </button>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="mx-auto grid min-h-full max-w-[280px] place-content-center justify-items-center gap-[0.4rem] text-center">
                        <Command size={26} />
                        <p className="mt-0 text-muted">
                          Select a result to inspect or open.
                        </p>
                      </div>
                    )}
                  </aside>
                </div>
                <footer className="flex min-h-9 flex-none items-center justify-end gap-[1.15rem] border-t border-border bg-bg px-4 py-3 font-mono text-[11px] leading-[1.35] font-normal tracking-[0.07em] text-muted uppercase max-[800px]:hidden">
                  <span>↑↓ Navigate</span>
                  <span>↵ Open</span>
                  <span>⌘/Ctrl ↵ New tab</span>
                  <span>Esc Close</span>
                </footer>
              </section>
            </div>,
            document.body,
          )
        : null}
    </ConsoleContext.Provider>
  );
}
