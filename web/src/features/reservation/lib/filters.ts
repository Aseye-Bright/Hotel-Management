import type { ResFilters } from "../types";
import { DAY_RE, STATUSES, UUID_RE } from "./constants";

type Search = Record<string, string | string[] | undefined>;

export function parseFilters(sp: Search): ResFilters {
  const one = (k: string) => {
    const v = sp[k];
    return Array.isArray(v) ? v[0] : v;
  };
  const day = (k: string) => {
    const v = one(k);
    return v && DAY_RE.test(v) ? v : undefined;
  };
  const id = (k: string) => {
    const v = one(k);
    return v && UUID_RE.test(v) ? v : undefined;
  };
  return {
    page: Math.max(1, Number.parseInt(one("page") ?? "1", 10) || 1),
    status: STATUSES.find((s) => s === one("status")),
    from: day("from"),
    to: day("to"),
    guestId: id("guest"),
    roomId: id("room"),
    guestName: one("name")?.trim().slice(0, 80) || undefined,
  };
}

/** Builds "?status=CONFIRMED&from=2026-12-01&page=2" (or "") from filters. */
export function toQuery(f: Partial<ResFilters>): string {
  const p = new URLSearchParams();
  if (f.status) p.set("status", f.status);
  if (f.from) p.set("from", f.from);
  if (f.to) p.set("to", f.to);
  if (f.guestId) p.set("guest", f.guestId);
  if (f.roomId) p.set("room", f.roomId);
  if (f.guestName) p.set("name", f.guestName);
  if (f.page && f.page > 1) p.set("page", String(f.page));
  const s = p.toString();
  return s ? `?${s}` : "";
}