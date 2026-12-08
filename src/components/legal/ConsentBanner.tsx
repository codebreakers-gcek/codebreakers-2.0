"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  History,
  Lock,
  ShieldCheck,
  X,
} from "lucide-react";

import { CONSENT_POLICY_VERSION } from "@/data/legal/legalConfig";
import {
  acceptAllOptionalConsents,
  acceptEssentialOnly,
  saveCustomConsentPreferences,
  setPreferencesModalOpen,
  useConsentHistory,
  useConsentState,
  usePreferencesModalOpen,
  withdrawOptionalConsents,
  type ConsentPreferences,
} from "@/lib/consent/consentStore";
import { useFocusTrap } from "@/components/shared/useFocusTrap";
import { useScrollLock } from "@/components/shared/useScrollLock";
import { Switch } from "@/components/ui/switch";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";

const BTN_BASE =
  "inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-[7px] rounded-[8px] px-4 py-2 text-[13px] whitespace-nowrap transition-[background-color,border-color,color,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 pointer-coarse:min-h-[44px]";
const BTN_PRIMARY = `${BTN_BASE} border border-[#1d4ed8] bg-[#1d4ed8] font-semibold text-white hover:border-[#2563eb] hover:bg-[#2563eb]`;
const BTN_SECONDARY = `${BTN_BASE} border border-border-input bg-surface font-semibold text-fg-strong hover:border-primary/60 hover:bg-surface-hover`;
const BTN_GHOST = `${BTN_BASE} border border-border bg-transparent font-medium text-fg-secondary hover:border-border-input hover:bg-surface-hover hover:text-fg-strong`;
const CARD_STACK_BTN =
  "inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border-0 bg-[#1d4ed8] px-4 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#2563eb] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2";

const PURPOSE_META: Array<{
  key: keyof ConsentPreferences;
  title: string;
  description: string;
  required?: boolean;
}> = [
  {
    key: "essential",
    title: "Essential Site Storage & Security",
    description:
      "Stores your Light/Dark theme selection, hero intro session flag, and privacy consent status so the site works reliably.",
    required: true,
  },
  {
    key: "privacyNoticeAck",
    title: "Privacy Notice Acknowledgement",
    description:
      "Records your acknowledgement of the CodeBreakers GCEK Privacy Policy and Data Governance notices (v" +
      CONSENT_POLICY_VERSION +
      ").",
    required: true,
  },
  {
    key: "externalEmbeds",
    title: "Third-Party Map Embeds (Google Maps)",
    description:
      "Loads the interactive Google Maps campus embed on the Contact page. Google may process IP and browser metadata when enabled.",
  },
  {
    key: "mediaShowcase",
    title: "Showcase & Event Media Preference",
    description:
      "Records your preference for public event gallery and project showcase visibility. Identifiable minor media still requires guardian authorization.",
  },
  {
    key: "promotionalUpdates",
    title: "Announcements & Hackathon Notices",
    description:
      "Opt-in preference for optional club announcements and hackathon highlights. Never bundled with essential access.",
  },
];

const ESSENTIAL_PURPOSES = PURPOSE_META.filter((item) => item.required);
const OPTIONAL_PURPOSES = PURPOSE_META.filter((item) => !item.required);

function ConsentPreferencesDialog() {
  const isOpen = usePreferencesModalOpen();
  const consentState = useConsentState();
  const history = useConsentHistory();
  const [mounted, setMounted] = useState(false);
  const [draft, setDraft] = useState<ConsentPreferences>(
    consentState.preferences,
  );
  const [showHistory, setShowHistory] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setDraft(consentState.preferences);
    }
  }, [isOpen, consentState.preferences]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreferencesModalOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  useFocusTrap(dialogRef, mounted && isOpen);
  useScrollLock(mounted && isOpen);

  const setPurpose = (key: keyof ConsentPreferences, checked: boolean) => {
    if (key === "essential" || key === "privacyNoticeAck") return;
    setDraft((prev) => ({ ...prev, [key]: checked }));
  };

  const enabledOptionalCount = OPTIONAL_PURPOSES.filter(
    (item) => draft[item.key],
  ).length;

  return (
    <AnimatePresence>
      {mounted && isOpen && (
        <motion.div
          key="cb-consent-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-0 z-[var(--z-console)] flex items-center justify-center bg-overlay p-4 backdrop-blur-[8px] max-[640px]:p-3"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreferencesModalOpen(false);
          }}
        >
          <motion.div
            key="cb-consent-modal-panel"
            ref={dialogRef}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-h-[min(90vh,780px)] w-full max-w-[640px] flex-col overflow-hidden rounded-[12px] border border-border-input bg-surface shadow-[var(--modal-shadow)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cb-consent-modal-title"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4 max-[640px]:px-4">
              <div className="flex items-center gap-3.5">
                <div className="flex size-10 flex-none items-center justify-center rounded-[10px] p-1.5">
                  <Image
                    src="/codebreakers-logo.png"
                    alt="CodeBreakers GCEK"
                    width={38}
                    height={38}
                    className="size-7 object-contain"
                  />
                </div>
                <div>
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] font-medium tracking-[0.1em] text-primary uppercase">
                      CodeBreakers GCEK
                    </span>
                  </div>
                  <h2
                    id="cb-consent-modal-title"
                    className="m-0 text-[18px] leading-tight font-bold text-fg-strong max-[640px]:text-[16.5px]"
                  >
                    Privacy &amp; Consent Preferences
                  </h2>
                </div>
              </div>
              <button
                type="button"
                className="inline-flex size-8 flex-none cursor-pointer items-center justify-center rounded-[8px] border border-border-light bg-transparent text-muted transition-colors hover:border-border-input hover:bg-surface-hover hover:text-fg-strong focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                aria-label="Close privacy preferences"
                onClick={() => setPreferencesModalOpen(false)}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-5 max-[640px]:px-4 max-[640px]:py-4"
            >
              <p className="m-0 text-[13px] leading-[1.6] text-fg-secondary [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-[3px]">
                Control optional embeds and communication preferences on{" "}
                <strong className="text-fg-strong">cbgcek.dev</strong>. All
                optional switches remain off unless you turn them on. Review
                our{" "}
                <Link
                  href="/legal/privacy-policy"
                  onClick={() => setPreferencesModalOpen(false)}
                >
                  Privacy Policy
                </Link>
                ,{" "}
                <Link
                  href="/legal/cookie-policy"
                  onClick={() => setPreferencesModalOpen(false)}
                >
                  Cookie Policy
                </Link>
                , and{" "}
                <Link
                  href="/legal/parental-consent"
                  onClick={() => setPreferencesModalOpen(false)}
                >
                  Under-18 Rules
                </Link>
                .
              </p>

              {/* Under-18 Notice */}
              <div className="flex items-start gap-3 rounded-[10px] border border-border bg-primary-alpha/50 px-3.5 py-3 text-[12.5px] leading-[1.55] text-fg [&_code]:font-mono [&_code]:text-[11.5px]">
                <ShieldCheck
                  size={17}
                  aria-hidden="true"
                  className="mt-0.5 flex-none text-primary"
                />
                <p className="m-0">
                  <strong className="text-fg-strong">
                    Students Under 18 &amp; Member Portals:
                  </strong>{" "}
                  Guardian authorization for minors is collected separately
                  during registration on <code>apps.cbgcek.dev</code> or{" "}
                  <code>forms.cbgcek.dev</code>. Optional permissions can be
                  withdrawn anytime.
                </p>
              </div>

              {/* Essential Section */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-[0.08em] text-muted uppercase">
                    <Lock size={12} aria-hidden="true" />
                    Strictly Necessary
                  </span>
                  <span className="font-mono text-[10.5px] text-muted">
                    Always active
                  </span>
                </div>

                <FieldGroup>
                  {ESSENTIAL_PURPOSES.map((item) => {
                    const inputId = `cb-consent-${item.key}`;
                    return (
                      <FieldLabel key={item.key} htmlFor={inputId}>
                        <Field
                          orientation="horizontal"
                          data-disabled="true"
                        >
                          <FieldContent>
                            <FieldTitle>
                              <span>{item.title}</span>
                              <span className="rounded-full border border-border-input bg-surface px-2 py-0.5 font-mono text-[9.5px] font-medium tracking-[0.06em] text-primary uppercase">
                                Essential
                              </span>
                            </FieldTitle>
                            <FieldDescription>
                              {item.description}
                            </FieldDescription>
                          </FieldContent>
                          <Switch
                            id={inputId}
                            size="sm"
                            checked
                            disabled
                            aria-label={item.title}
                          />
                        </Field>
                      </FieldLabel>
                    );
                  })}
                </FieldGroup>
              </div>

              {/* Optional Choice Cards */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-muted uppercase">
                    Optional Preferences
                  </span>
                  <span className="font-mono text-[10.5px] text-primary">
                    {enabledOptionalCount} of {OPTIONAL_PURPOSES.length} enabled
                  </span>
                </div>

                <FieldGroup>
                  {OPTIONAL_PURPOSES.map((item) => {
                    const checked = draft[item.key];
                    const inputId = `cb-consent-${item.key}`;
                    return (
                      <FieldLabel key={item.key} htmlFor={inputId}>
                        <Field orientation="horizontal">
                          <FieldContent>
                            <FieldTitle>{item.title}</FieldTitle>
                            <FieldDescription>
                              {item.description}
                            </FieldDescription>
                          </FieldContent>
                          <Switch
                            id={inputId}
                            checked={checked}
                            onCheckedChange={(nextChecked) =>
                              setPurpose(item.key, nextChecked)
                            }
                            aria-label={item.title}
                          />
                        </Field>
                      </FieldLabel>
                    );
                  })}
                </FieldGroup>
              </div>

              {/* Audit Log Toggle & Withdraw */}
              <div className="flex flex-col gap-2.5 border-t border-border-light pt-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    aria-expanded={showHistory}
                    className="inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-[12px] font-semibold text-primary hover:underline focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                    onClick={() => setShowHistory((prev) => !prev)}
                  >
                    <History size={13} aria-hidden="true" />
                    <span>
                      {showHistory
                        ? `Hide Local Consent Log (${history.length})`
                        : `View Local Consent Log (${history.length})`}
                    </span>
                  </button>
                  {consentState.decided && (
                    <button
                      type="button"
                      className="cursor-pointer border-0 bg-transparent p-0 text-[12px] font-semibold text-danger underline underline-offset-[3px] focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
                      onClick={() => {
                        withdrawOptionalConsents();
                        setPreferencesModalOpen(false);
                      }}
                    >
                      Withdraw All Optional
                    </button>
                  )}
                </div>

                <AnimatePresence initial={false}>
                  {showHistory && (
                    <motion.div
                      key="cb-consent-log"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        className="rounded-[8px] border border-border bg-bg-secondary px-3.5 py-3"
                        aria-live="polite"
                      >
                        {history.length === 0 ? (
                          <p className="m-0 text-[12px] text-muted">
                            No consent actions recorded in this browser yet.
                          </p>
                        ) : (
                          <ul className="m-0 flex flex-col gap-1.5 pl-4 font-mono text-[11px] text-fg-secondary">
                            {history.slice(0, 8).map((entry) => (
                              <li key={entry.id}>
                                <strong className="text-fg-strong">
                                  {entry.action}
                                </strong>{" "}
                                · {entry.channel} · v{entry.policyVersion} ·{" "}
                                <time dateTime={entry.timestamp}>
                                  {new Date(entry.timestamp).toLocaleString()}
                                </time>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border bg-surface-secondary/80 px-6 py-3.5 max-[640px]:px-4">
              <button
                type="button"
                className={`${BTN_GHOST} max-[540px]:w-full`}
                onClick={() => {
                  acceptEssentialOnly("preferences_modal");
                  setPreferencesModalOpen(false);
                }}
              >
                Essential Only
              </button>
              <div className="flex flex-wrap items-center gap-2 max-[540px]:w-full">
                <button
                  type="button"
                  className={`${BTN_SECONDARY} max-[540px]:flex-1`}
                  onClick={() => {
                    saveCustomConsentPreferences(draft, "preferences_modal");
                    setPreferencesModalOpen(false);
                  }}
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  className={`${BTN_PRIMARY} max-[540px]:flex-1`}
                  onClick={() => {
                    acceptAllOptionalConsents("preferences_modal");
                    setPreferencesModalOpen(false);
                  }}
                >
                  Accept All Optional
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function ConsentBanner() {
  const consent = useConsentState();
  const modalOpen = usePreferencesModalOpen();
  const [mounted, setMounted] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const showBanner = mounted && !consent.decided && !modalOpen;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {showBanner && (
          <motion.aside
            key="cb-consent-banner"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-4 bottom-4 z-[var(--z-overlay)] w-[min(368px,calc(100vw-2rem))] overflow-hidden rounded-[12px] border border-border-input bg-surface shadow-[var(--modal-shadow)] max-[480px]:inset-x-3 max-[480px]:bottom-3 max-[480px]:w-auto"
            role="region"
            aria-label="Privacy and consent notice"
          >
            {/* Top brand header */}
            <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
              <span className="rounded-full border border-border-input bg-surface-secondary px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] text-muted uppercase">
                Policy v{CONSENT_POLICY_VERSION}
              </span>
              <div className="flex items-center gap-2">
                <Image
                  src="/codebreakers-logo.png"
                  alt="CodeBreakers GCEK"
                  width={22}
                  height={22}
                  className="size-[22px] flex-none object-contain"
                />
                <div className="text-right leading-none">
                  <span className="block font-display text-[17px] leading-none font-bold tracking-[0.06em] text-fg-strong uppercase">
                    CodeBreakers
                  </span>
                  <span className="mt-0.5 block font-mono text-[9.5px] tracking-[0.05em] text-muted">
                    by GCEK CSE
                  </span>
                </div>
              </div>
            </div>

            {/* Content & stacked action buttons */}
            <div className="px-5 pt-4 pb-5">
              <h2 className="m-0 text-[15px] leading-[1.35] font-bold text-fg-strong">
                This website uses browser storage
              </h2>
              <p className="mt-2 mb-0 text-[13px] leading-[1.55] text-fg-secondary">
                We use essential browser storage for theme preferences and zero
                ad trackers. Optional third-party embeds (such as Google Maps)
                load only if allowed.
              </p>

              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-2.5 inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-[12.5px] font-semibold text-fg-strong transition-colors hover:text-primary focus-visible:outline-1 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                <span>{expanded ? "Show less" : "Show more"}</span>
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    key="cb-consent-details"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 space-y-2 border-t border-border-light pt-3 text-[12px] leading-[1.55] text-fg-secondary [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-[3px]">
                      <p className="m-0">
                        All optional permissions start disabled. Review our{" "}
                        <Link href="/legal/privacy-policy">Privacy Policy</Link>,{" "}
                        <Link href="/legal/cookie-policy">Cookie Policy</Link>, and{" "}
                        <Link href="/legal/parental-consent">Under-18 Rules</Link>.
                      </p>
                      <p className="m-0 text-muted">
                        You can update or withdraw optional choices anytime via
                        Privacy Choices in the footer.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  className={CARD_STACK_BTN}
                  onClick={() => acceptAllOptionalConsents("consent_banner")}
                >
                  Allow all
                </button>
                <button
                  type="button"
                  className={CARD_STACK_BTN}
                  onClick={() => setPreferencesModalOpen(true)}
                >
                  <span>Customize</span>
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={CARD_STACK_BTN}
                  onClick={() => acceptEssentialOnly("consent_banner")}
                >
                  Deny
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <ConsentPreferencesDialog />
    </MotionConfig>
  );
}
