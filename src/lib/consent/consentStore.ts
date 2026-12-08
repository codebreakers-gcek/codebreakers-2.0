"use client";

import { useSyncExternalStore } from "react";
import { CONSENT_POLICY_VERSION } from "@/data/legal/legalConfig";

export type ConsentPurposeKey =
  | "essential"
  | "privacyNoticeAck"
  | "externalEmbeds"
  | "mediaShowcase"
  | "promotionalUpdates";

export type ConsentPreferences = Record<ConsentPurposeKey, boolean>;

export type ConsentCollectionChannel =
  | "consent_banner"
  | "preferences_modal"
  | "withdrawal_action";

export interface ConsentAuditEntry {
  id: string;
  timestamp: string;
  policyVersion: string;
  channel: ConsentCollectionChannel;
  action: "accepted_all" | "essential_only" | "custom_saved" | "withdrawn";
  preferences: ConsentPreferences;
}

export interface StoredConsentState {
  policyVersion: string;
  updatedAt: string;
  decided: boolean;
  preferences: ConsentPreferences;
}

export const DEFAULT_CONSENT_PREFERENCES: ConsentPreferences = {
  essential: true,
  privacyNoticeAck: false,
  externalEmbeds: false,
  mediaShowcase: false,
  promotionalUpdates: false,
};

const CONSENT_STORAGE_KEY = "cb_consent_v1";
const CONSENT_HISTORY_KEY = "cb_consent_history_v1";
const CONSENT_COOKIE_NAME = "cb_consent_v1";
const MAX_HISTORY_ENTRIES = 50;

const SERVER_SNAPSHOT: StoredConsentState = {
  policyVersion: CONSENT_POLICY_VERSION,
  updatedAt: "",
  decided: false,
  preferences: DEFAULT_CONSENT_PREFERENCES,
};

let cachedState: StoredConsentState = SERVER_SNAPSHOT;
let cachedHistory: ConsentAuditEntry[] = [];
let hydratedFromStorage = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `cb-${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
}

function normalizePreferences(
  input?: Partial<ConsentPreferences> | null,
): ConsentPreferences {
  return {
    essential: true,
    privacyNoticeAck: Boolean(input?.privacyNoticeAck),
    externalEmbeds: Boolean(input?.externalEmbeds),
    mediaShowcase: Boolean(input?.mediaShowcase),
    promotionalUpdates: Boolean(input?.promotionalUpdates),
  };
}

function hydrateOnce() {
  if (hydratedFromStorage || typeof window === "undefined") return;
  hydratedFromStorage = true;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredConsentState>;
      const sameVersion = parsed.policyVersion === CONSENT_POLICY_VERSION;
      cachedState = {
        policyVersion: CONSENT_POLICY_VERSION,
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
        decided: Boolean(parsed.decided) && sameVersion,
        preferences: normalizePreferences(parsed.preferences),
      };
    }
  } catch {
    cachedState = SERVER_SNAPSHOT;
  }

  try {
    const rawHist = window.localStorage.getItem(CONSENT_HISTORY_KEY);
    if (rawHist) {
      const parsed = JSON.parse(rawHist);
      if (Array.isArray(parsed)) {
        cachedHistory = parsed.slice(0, MAX_HISTORY_ENTRIES) as ConsentAuditEntry[];
      }
    }
  } catch {
    cachedHistory = [];
  }
}

function persistState(
  next: StoredConsentState,
  channel: ConsentCollectionChannel,
  action: ConsentAuditEntry["action"],
) {
  cachedState = next;
  const entry: ConsentAuditEntry = {
    id: generateId(),
    timestamp: next.updatedAt,
    policyVersion: next.policyVersion,
    channel,
    action,
    preferences: { ...next.preferences },
  };
  cachedHistory = [entry, ...cachedHistory].slice(0, MAX_HISTORY_ENTRIES);

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
      window.localStorage.setItem(
        CONSENT_HISTORY_KEY,
        JSON.stringify(cachedHistory),
      );
      const cookiePayload = encodeURIComponent(
        JSON.stringify({
          v: next.policyVersion,
          d: next.decided ? 1 : 0,
          e: next.preferences.externalEmbeds ? 1 : 0,
        }),
      );
      document.cookie = `${CONSENT_COOKIE_NAME}=${cookiePayload};path=/;max-age=15552000;SameSite=Lax`;
    } catch {
      // Ignore storage failures in restricted browser environments
    }
  }

  notifyListeners();
}

export function subscribeConsent(callback: () => void): () => void {
  hydrateOnce();
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function getConsentSnapshot(): StoredConsentState {
  hydrateOnce();
  return cachedState;
}

export function getConsentServerSnapshot(): StoredConsentState {
  return SERVER_SNAPSHOT;
}

export function getConsentHistorySnapshot(): ConsentAuditEntry[] {
  hydrateOnce();
  return cachedHistory;
}

const EMPTY_HISTORY: ConsentAuditEntry[] = [];
export function getConsentHistoryServerSnapshot(): ConsentAuditEntry[] {
  return EMPTY_HISTORY;
}

export function useConsentState(): StoredConsentState {
  return useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot,
  );
}

export function useConsentHistory(): ConsentAuditEntry[] {
  return useSyncExternalStore(
    subscribeConsent,
    getConsentHistorySnapshot,
    getConsentHistoryServerSnapshot,
  );
}

export function acceptEssentialOnly(
  channel: ConsentCollectionChannel = "consent_banner",
) {
  persistState(
    {
      policyVersion: CONSENT_POLICY_VERSION,
      updatedAt: new Date().toISOString(),
      decided: true,
      preferences: {
        essential: true,
        privacyNoticeAck: true,
        externalEmbeds: false,
        mediaShowcase: false,
        promotionalUpdates: false,
      },
    },
    channel,
    "essential_only",
  );
}

export function acceptAllOptionalConsents(
  channel: ConsentCollectionChannel = "consent_banner",
) {
  persistState(
    {
      policyVersion: CONSENT_POLICY_VERSION,
      updatedAt: new Date().toISOString(),
      decided: true,
      preferences: {
        essential: true,
        privacyNoticeAck: true,
        externalEmbeds: true,
        mediaShowcase: true,
        promotionalUpdates: true,
      },
    },
    channel,
    "accepted_all",
  );
}

export function saveCustomConsentPreferences(
  prefs: Partial<ConsentPreferences>,
  channel: ConsentCollectionChannel = "preferences_modal",
) {
  persistState(
    {
      policyVersion: CONSENT_POLICY_VERSION,
      updatedAt: new Date().toISOString(),
      decided: true,
      preferences: normalizePreferences({ ...prefs, privacyNoticeAck: true }),
    },
    channel,
    "custom_saved",
  );
}

export function withdrawOptionalConsents() {
  persistState(
    {
      policyVersion: CONSENT_POLICY_VERSION,
      updatedAt: new Date().toISOString(),
      decided: true,
      preferences: {
        essential: true,
        privacyNoticeAck: cachedState.preferences.privacyNoticeAck,
        externalEmbeds: false,
        mediaShowcase: false,
        promotionalUpdates: false,
      },
    },
    "withdrawal_action",
    "withdrawn",
  );
}

let preferencesModalOpen = false;
const modalListeners = new Set<() => void>();

export function setPreferencesModalOpen(open: boolean) {
  preferencesModalOpen = open;
  for (const listener of modalListeners) {
    listener();
  }
}

export function usePreferencesModalOpen(): boolean {
  return useSyncExternalStore(
    (cb) => {
      modalListeners.add(cb);
      return () => modalListeners.delete(cb);
    },
    () => preferencesModalOpen,
    () => false,
  );
}
