// hm:pay-v1
import type { components } from "@/features/shared/api/schema";

export type Invoice = components["schemas"]["InvoiceResponse"];
export type InvoicePage = components["schemas"]["PageResponseInvoiceResponse"];
export type InvStatus = NonNullable<Invoice["status"]>;
export type PayMethod = NonNullable<Invoice["paymentMethod"]>;
export type InvFilters = { page: number; status?: InvStatus; number?: string; guest?: string; reservation?: string };
export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };
export type ActionState = { ok: boolean; message?: string } | null;
