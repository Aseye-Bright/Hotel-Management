"use server";
// hm:pay-v1

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { UUID } from "@/features/shared/lib/search";
import { PAY_PATH } from "../lib/constants";
import type { ActionState, PayAction } from "../types";

export async function runPaymentAction(id: string, kind: PayAction, _prev: ActionState, form: FormData): Promise<ActionState> {
  if (!UUID.test(id)) return { ok: false, message: "That payment could not be found." };
  const note = String(form.get("note") ?? "").trim();
  if (kind === "reject" && !note) return { ok: false, message: "Give the guest a reason." };
  if (kind === "refund" && !note) return { ok: false, message: "Enter the MoMo reference of the refund." };

  const { access } = await getTokens();
  const params = { path: { paymentId: id } };
  let out: { response: Response; error?: unknown };
  try {
    const client = api(access);
    out =
      kind === "confirm"
        ? await client.PATCH("/api/v1/payments/{paymentId}/confirm", { params })
        : kind === "reject"
          ? await client.PATCH("/api/v1/payments/{paymentId}/reject", { params, body: { reason: note } })
          : await client.PATCH("/api/v1/payments/{paymentId}/refunded", { params, body: { reference: note } });
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, message: errorMessage(out.error, "We couldn't update this payment.") };

  revalidatePath(PAY_PATH);
  revalidatePath(`${PAY_PATH}/[id]`, "page");
  revalidatePath("/dashboard/reservations");
  revalidatePath("/dashboard/reservations/[id]", "page");
  revalidatePath("/dashboard");
  return { ok: true };
}
