import type { GuestFilters } from "../types";
import { SEARCH_BY } from "./constants";

type Search = Record<string, string | string[] | undefined>;

export function parseFilters(sp: Search): GuestFilters {
  const one = (k: string) => {
    const v = sp[k];
    return Array.isArray(v) ? v[0] : v;
  };
  const page = Math.max(1, Number.parseInt(one("page") ?? "1", 10) || 1);
  const by = SEARCH_BY.find((o) => o.id === one("by"))?.id ?? "name";
  const q = one("q")?.trim().slice(0, 40) || undefined;
  return { page, by, q };
}

/** Builds "?by=phone&q=024&page=2" (or "") from filters. */
export function toQuery(f: Partial<GuestFilters>): string {
  const p = new URLSearchParams();
  if (f.q) {
    p.set("q", f.q);
    if (f.by && f.by !== "name") p.set("by", f.by);
  }
  if (f.page && f.page > 1) p.set("page", String(f.page));
  const s = p.toString();
  return s ? `?${s}` : "";
}