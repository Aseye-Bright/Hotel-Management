"use server";
// hm:pay-v1

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { UUID } from "@/features/shared/lib/search";
import { BILL_PATH, METHODS } from "../lib/constants";
import type { ActionState } from "../types";

export async function payInvoice(id: string, _prev: ActionState, form: FormData): Promise<ActionState> {
  if (!UUID.test(id)) return { ok: false, message: "That invoice could not be found." };
  const paymentMethod = METHODS.find((m) => m === form.get("paymentMethod"));
  if (!paymentMethod) return { ok: false, message: "Pick how the guest paid." };

  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).PATCH("/api/v1/invoices/{invoiceId}/pay", { params: { path: { invoiceId: id } }, body: { paymentMethod } });
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, message: errorMessage(out.error, "We couldn't mark this invoice as paid.") };

  revalidatePath(BILL_PATH);
  revalidatePath(`${BILL_PATH}/[id]`, "page");
  revalidatePath("/dashboard/reservations/[id]", "page");
  revalidatePath("/dashboard");
  return { ok: true };
}
