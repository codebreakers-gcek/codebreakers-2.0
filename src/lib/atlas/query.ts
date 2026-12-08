import { ATLAS_RESULT_KINDS, type AtlasResultKind } from "@/lib/constants";
import type { ParsedAtlasQuery } from "@/lib/atlas/types";

const FILTERS = new Set(["type", "tag", "status"]);

const KIND_ALIASES: Record<string, AtlasResultKind> = {
  routes: "route",
  pages: "route",
  events: "event",
  domains: "domain",
  modules: "domain",
  team: "team",
  people: "team",
  developers: "team",
  leads: "team",
  alumni: "team",
  faqs: "faq",
  commands: "command",
};

function unquote(value: string): string {
  return value.replace(/^(["'])(.*)\1$/, "$2");
}

export function parseAtlasQuery(value: string): ParsedAtlasQuery {
  const filters: ParsedAtlasQuery["filters"] = { kinds: [] };
  const phrases: string[] = [];
  const terms: string[] = [];
  const tokens = value.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g) ?? [];

  for (const token of tokens) {
    const separator = token.indexOf(":");
    if (
      separator > 0 &&
      FILTERS.has(token.slice(0, separator).toLowerCase())
    ) {
      const key = token.slice(0, separator).toLowerCase();
      const raw = unquote(token.slice(separator + 1)).trim();
      if (!raw) continue;
      if (key === "type") {
        const normalized = raw.toLowerCase();
        const kind =
          KIND_ALIASES[normalized] ??
          (ATLAS_RESULT_KINDS.includes(normalized as AtlasResultKind)
            ? (normalized as AtlasResultKind)
            : undefined);
        if (kind && !filters.kinds.includes(kind)) filters.kinds.push(kind);
      } else if (key === "tag") {
        filters.tag = raw;
      } else if (key === "status") {
        filters.status = raw;
      }
      continue;
    }
    const clean = unquote(token).trim();
    if (clean) {
      terms.push(clean);
      if (/^["']/.test(token)) phrases.push(clean);
    }
  }

  return { text: terms.join(" ").trim(), phrases, filters };
}
