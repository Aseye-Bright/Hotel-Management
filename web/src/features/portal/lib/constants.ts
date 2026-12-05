import type { Network, PayStatus, TripStatus } from "../types";

export const PORTAL_PATH = "/portal";
export const TRIPS_PATH = "/portal/trips";
export const BOOK_PATH = "/portal/book";
export const TRIPS_PAGE_SIZE = 20;

/** Trips that still matter: upcoming, awaiting a deposit, or under way. */
export const ACTIVE: TripStatus[] = ["PENDING_PAYMENT", "CONFIRMED", "CHECKED_IN"];
/** A guest can cancel until they check in. */
export const CANCELLABLE: TripStatus[] = ["PENDING_PAYMENT", "CONFIRMED"];

export const TRIP_LABEL: Record<TripStatus, string> = {
  PENDING_PAYMENT: "Awaiting deposit",
  CONFIRMED: "Confirmed",
  CHECKED_IN: "Checked in",
  CHECKED_OUT: "Completed",
  CANCELLED: "Cancelled",
};
export const TRIP_TONE: Record<TripStatus, string> = {
  PENDING_PAYMENT: "bg-[var(--fy-amber-bg)] text-[var(--fy-amber)]",
  CONFIRMED: "bg-[var(--fy-soft)] text-[var(--fy-text)]",
  CHECKED_IN: "bg-[var(--fy-950)] text-[#f1f8f3]",
  CHECKED_OUT: "bg-muted text-muted-foreground",
  CANCELLED: "bg-[var(--fy-rose-bg)] text-[var(--fy-rose)]",
};

export const PAY_LABEL: Record<PayStatus, string> = {
  SUBMITTED: "Awaiting confirmation",
  CONFIRMED: "Confirmed",
  REJECTED: "Rejected",
  REFUND_DUE: "Refund due",
  REFUNDED: "Refunded",
};
export const PAY_TONE: Record<PayStatus, string> = {
  SUBMITTED: "bg-[var(--fy-amber-bg)] text-[var(--fy-amber)]",
  CONFIRMED: "bg-[var(--fy-soft)] text-[var(--fy-text)]",
  REJECTED: "bg-[var(--fy-rose-bg)] text-[var(--fy-rose)]",
  REFUND_DUE: "bg-[var(--fy-amber-bg)] text-[var(--fy-amber)]",
  REFUNDED: "bg-muted text-muted-foreground",
};

export const NETWORK_LABEL: Record<Network, string> = {
  MTN: "MTN MoMo",
  TELECEL: "Telecel Cash",
  AIRTELTIGO: "AirtelTigo Money",
};