import type { Search } from "@/features/shared/lib/search";
import { ROOM_TYPES } from "@/features/room/lib/constants";
import { MAX_GUESTS } from "./constants";
import type { PublicFilters, RoomType, Stay } from "../types";

const DATE = /^\d{4}-\d{2}-\d{2}$/;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;

export const todayIso = () => new Date().toISOString().slice(0, 10);

function isDate(s?: string): s is string {
  if (!s || !DATE.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

function posInt(s?: string): number | undefined {
  const n = Number(s);
  return s && Number.isInteger(n) && n > 0 ? n : undefined;
}

function amount(s?: string): number | undefined {
  const n = Number(s);
  return s && Number.isFinite(n) && n >= 0 ? n : undefined;
}

/** Reads the URL into safe filters. Bad dates are dropped and explained in `issue`. */
export function parseFilters(sp: Search): { filters: PublicFilters; issue?: string } {
  const type = first(sp.type);
  const filters: PublicFilters = {
    page: posInt(first(sp.page)) ?? 1,
    type: ROOM_TYPES.includes(type as RoomType) ? (type as RoomType) : undefined,
    guests: Math.min(posInt(first(sp.guests)) ?? 0, MAX_GUESTS) || undefined,
    minPrice: amount(first(sp.minPrice)),
    maxPrice: amount(first(sp.maxPrice)),
  };
  if (filters.minPrice !== undefined && filters.maxPrice !== undefined && filters.minPrice > filters.maxPrice) {
    [filters.minPrice, filters.maxPrice] = [filters.maxPrice, filters.minPrice];
  }

  const checkIn = first(sp.checkInDate);
  const checkOut = first(sp.checkOutDate);
  let issue: string | undefined;
  if (checkIn || checkOut) {
    if (!isDate(checkIn) || !isDate(checkOut)) issue = "Pick both a check-in and a check-out date.";
    else if (checkIn < todayIso()) issue = "Check-in can't be in the past.";
    else if (checkOut <= checkIn) issue = "Check-out must be after check-in.";
    else {
      filters.checkInDate = checkIn;
      filters.checkOutDate = checkOut;
    }
  }
  return { filters, issue };
}

export function toQuery(f: Partial<PublicFilters>): string {
  const p = new URLSearchParams();
  const put = (k: string, v?: string | number) => {
    if (v !== undefined && v !== "") p.set(k, String(v));
  };
  put("checkInDate", f.checkInDate);
  put("checkOutDate", f.checkOutDate);
  put("guests", f.guests);
  put("type", f.type);
  put("minPrice", f.minPrice);
  put("maxPrice", f.maxPrice);
  if (f.page && f.page > 1) put("page", f.page);
  const s = p.toString();
  return s ? `?${s}` : "";
}

export const stayQuery = (s: Stay) => toQuery({ checkInDate: s.checkInDate, checkOutDate: s.checkOutDate, guests: s.guests });

export function fmtDay(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

export const stayLabel = (a: string, b: string) => `${fmtDay(a)} to ${fmtDay(b)}`;

export function nightsBetween(a: string, b: string): number {
  return Math.max(0, Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000));
}