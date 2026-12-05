// hm:pay-v1
import type { InvStatus, PayMethod } from "../types";

export const BILL_PATH = "/dashboard/billing";
export const PAGE_SIZE = 12;

export const STATUSES: InvStatus[] = ["UNPAID", "PAID"];
export const STATUS_LABEL: Record<InvStatus, string> = { UNPAID: "Unpaid", PAID: "Paid" };
export const STATUS_TONE: Record<InvStatus, string> = {
  UNPAID: "bg-[var(--fy-amber-bg)] text-[var(--fy-amber)]",
  PAID: "bg-[var(--fy-soft)] text-[var(--fy-text)]",
};
export const METHODS: PayMethod[] = ["CASH", "MOBILE_MONEY", "CARD", "BANK_TRANSFER"];
export const METHOD_LABEL: Record<PayMethod, string> = { CASH: "Cash", MOBILE_MONEY: "Mobile money", CARD: "Card", BANK_TRANSFER: "Bank transfer" };
