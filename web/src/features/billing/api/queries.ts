// hm:pay-v1
import "server-only";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { PAGE_SIZE } from "../lib/constants";
import type { InvFilters, Invoice, InvoicePage, Result } from "../types";

export async function fetchInvoices(f: InvFilters): Promise<Result<InvoicePage>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/invoices", {
      params: { query: { page: f.page, size: PAGE_SIZE, sort: ["createdAt,desc"], status: f.status, invoiceNumber: f.number, guestName: f.guest, reservationId: f.reservation } },
    });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load the invoices.") };
  return { ok: true, data: body };
}

export async function fetchInvoice(id: string): Promise<Result<Invoice>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/invoices/{invoiceId}", { params: { path: { invoiceId: id } } });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load this invoice.") };
  return { ok: true, data: body };
}
