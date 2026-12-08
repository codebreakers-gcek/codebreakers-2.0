import type { AtlasResultKind } from "@/lib/constants";

export type AtlasAction = {
  label: string;
  href?: string;
  command?: "toggle-theme";
  external?: boolean;
};

export type AtlasResult = {
  id: string;
  kind: AtlasResultKind;
  title: string;
  description: string;
  href?: string;
  date?: string;
  tags?: string[];
  status?: string;
  matchReason: string;
  score: number;
  actions?: AtlasAction[];
};

export type AtlasFilters = {
  kinds: AtlasResultKind[];
  tag?: string;
  status?: string;
};

export type ParsedAtlasQuery = {
  text: string;
  phrases: string[];
  filters: AtlasFilters;
};
