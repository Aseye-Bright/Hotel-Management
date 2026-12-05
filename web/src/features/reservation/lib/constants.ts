import type { ResStatus } from "../types";

export const RES_PATH = "/dashboard/reservations";
export const PAGE_SIZE = 12;
/** Times from the backend are shown in the hotel's own time zone. */
export const HOTEL_TZ = "Africa/Accra";

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

export const STATUSES: ResStatus[] = ["PENDING_PAYMENT", "CONFIRMED", "CHECKED_IN", "CHECKED_OUT", "CANCELLED"];
export const STATUS_LABEL: Record<ResStatus, string> = {
  PENDING_PAYMENT: "Awaiting payment",
  CONFIRMED: "Confirmed",
  CHECKED_IN: "Checked in",
  CHECKED_OUT: "Checked out",
  CANCELLED: "Cancelled",
};
export const STATUS_TONE: Record<ResStatus, string> = {
  PENDING_PAYMENT: "bg-[var(--fy-amber-bg)] text-[var(--fy-amber)]",
  CONFIRMED: "bg-[var(--fy-soft)] text-[var(--fy-text)]",
  CHECKED_IN: "bg-[var(--fy-950)] text-[#f1f8f3]",
  CHECKED_OUT: "bg-muted text-muted-foreground",
  CANCELLED: "bg-[var(--fy-rose-bg)] text-[var(--fy-rose)]",
};