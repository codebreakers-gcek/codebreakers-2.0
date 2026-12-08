/**
 * Shared constants for CodeBreakers GCEK
 */

export const CURRENT_TENURE = "2026-27";
export const APP_TIME_ZONE = "Asia/Kolkata";

export const MODULES = [
  "Software Development",
  "Competitive Programming",
  "Machine Learning",
  "Cybersecurity",
  "Design",
] as const;

export type ModuleName = (typeof MODULES)[number];
export const ROLE_MODULES = [...MODULES] as const;
export type RoleModuleName = (typeof ROLE_MODULES)[number];

export const MODULE_ACCENTS: Record<RoleModuleName | "General", string> = {
  "Software Development": "var(--module-software-accent)",
  "Competitive Programming": "var(--module-cp-accent)",
  "Machine Learning": "var(--module-ml-accent)",
  Cybersecurity: "var(--module-security-accent)",
  Design: "var(--module-design-accent)",
  General: "var(--muted)",
};

export const MODULE_DESCRIPTIONS: Record<RoleModuleName, string> = {
  "Software Development":
    "Building scalable web, mobile, and campus applications.",
  "Competitive Programming":
    "Sharpening problem-solving skills through 9-Lock Challenges and CodeCHEF.",
  "Machine Learning": "Harnessing data, AI algorithms, and intelligent systems.",
  Cybersecurity: "Securing infrastructure, networks, and cryptography challenges.",
  Design: "Crafting intuitive interfaces and compelling visual experiences.",
};

export const ATLAS_RESULT_KINDS = [
  "route",
  "command",
  "domain",
  "event",
  "team",
  "faq",
] as const;

export type AtlasResultKind = (typeof ATLAS_RESULT_KINDS)[number];
