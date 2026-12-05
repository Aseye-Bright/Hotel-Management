// hm:pay-v1
import "server-only";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { PAGE_SIZE } from "../lib/constants";
import type { PayFilters, Payment, PaymentPage, Result } from "../types";

export async function fetchPayments(f: PayFilters): Promise<Result<PaymentPage>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/payments", {
      params: { query: { page: f.page, size: PAGE_SIZE, sort: ["createdAt,desc"], status: f.status, bookingCode: f.code, transactionId: f.txn, reservationId: f.reservation } },
    });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load the payments.") };
  return { ok: true, data: body };
}

export async function fetchPayment(id: string): Promise<Result<Payment>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/payments/{paymentId}", { params: { path: { paymentId: id } } });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load this payment.") };
  return { ok: true, data: body };
}
