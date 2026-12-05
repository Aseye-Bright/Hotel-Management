// hm:pay-v1
import type { components } from "@/features/shared/api/schema";

export type Payment = components["schemas"]["PaymentResponse"];
export type PaymentPage = components["schemas"]["PageResponsePaymentResponse"];
export type PayStatus = NonNullable<Payment["status"]>;
export type PayAction = "confirm" | "reject" | "refund";
export type PayFilters = { page: number; status?: PayStatus; code?: string; txn?: string; reservation?: string };
export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };
export type ActionState = { ok: boolean; message?: string } | null;
