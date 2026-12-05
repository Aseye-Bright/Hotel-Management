import type { RoomFilters } from "../types";
import { ROOM_STATUSES, ROOM_TYPES } from "./constants";

type Search = Record<string, string | string[] | undefined>;

export function parseFilters(sp: Search): RoomFilters {
  const one = (k: string) => {
    const v = sp[k];
    return Array.isArray(v) ? v[0] : v;
  };
  const page = Math.max(1, Number.parseInt(one("page") ?? "1", 10) || 1);
  const type = ROOM_TYPES.find((t) => t === one("type"));
  const status = ROOM_STATUSES.find((s) => s === one("status"));
  const q = one("q")?.trim().slice(0, 20) || undefined;
  return { page, type, status, q };
}

/** Builds "?type=SUITE&page=2" (or "") from filters. */
export function toQuery(f: Partial<RoomFilters>): string {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.type) p.set("type", f.type);
  if (f.status) p.set("status", f.status);
  if (f.page && f.page > 1) p.set("page", String(f.page));
  const s = p.toString();
  return s ? `?${s}` : "";
}