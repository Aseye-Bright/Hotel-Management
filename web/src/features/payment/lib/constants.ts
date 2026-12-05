// hm:pay-v1
import type { PayStatus } from "../types";

export const PAY_PATH = "/dashboard/payments";
export const PAGE_SIZE = 12;

export const STATUSES: PayStatus[] = ["SUBMITTED", "CONFIRMED", "REJECTED", "REFUND_DUE", "REFUNDED"];
export const STATUS_LABEL: Record<PayStatus, string> = {
  SUBMITTED: "To review",
  CONFIRMED: "Confirmed",
  REJECTED: "Rejected",
  REFUND_DUE: "Refund due",
  REFUNDED: "Refunded",
};
export const STATUS_TONE: Record<PayStatus, string> = {
  SUBMITTED: "bg-[var(--fy-amber-bg)] text-[var(--fy-amber)]",
  CONFIRMED: "bg-[var(--fy-soft)] text-[var(--fy-text)]",
  REJECTED: "bg-[var(--fy-rose-bg)] text-[var(--fy-rose)]",
  REFUND_DUE: "bg-[var(--fy-rose-bg)] text-[var(--fy-rose)]",
  REFUNDED: "bg-muted text-muted-foreground",
};
