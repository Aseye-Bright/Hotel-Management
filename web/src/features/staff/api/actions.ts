"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { getUser } from "@/features/auth/lib/user";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { STAFF_PATH, STAFF_ROLES } from "../lib/constants";
import type { ActionState, FieldErrors } from "../types";

type Reply = { response: Response; error?: unknown };

async function send(run: (token?: string) => Promise<Reply>, fallback: string, done?: string): Promise<ActionState> {
  const user = await getUser();
  if (user?.role !== "ADMIN") return { ok: false, message: "Only administrators can manage staff." };
  const { access } = await getTokens();
  let out: Reply;
  try {
    out = await run(access);
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, message: errorMessage(out.error, fallback) };
  revalidatePath(STAFF_PATH);
  return { ok: true, message: done };
}

const idOf = (form: FormData) => String(form.get("id") ?? "");

export async function inviteStaff(_prev: ActionState, form: FormData): Promise<ActionState> {
  const text = (k: string) => String(form.get(k) ?? "").trim();
  const firstName = text("firstName");
  const lastName = text("lastName");
  const email = text("email");
  const role = STAFF_ROLES.find((r) => r === form.get("role"));

  const values = { firstName, lastName, email, role: role ?? "" };
  const errors: FieldErrors = {};
  if (!firstName) errors.firstName = "Enter the first name.";
  if (!lastName) errors.lastName = "Enter the last name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
  if (!role) errors.role = "Pick a role.";
  if (!role || Object.keys(errors).length > 0) return { ok: false, errors, values };

  const result = await send((token) => api(token).POST("/api/v1/staff", { body: { email, firstName, lastName, role } }), "We couldn't invite this person.");
  return result?.ok ? result : { ...result, ok: false, values };
}

export async function resendInvite(_prev: ActionState, form: FormData): Promise<ActionState> {
  const id = idOf(form);
  if (!id) return { ok: false, message: "That person could not be found." };
  return send((token) => api(token).POST("/api/v1/staff/{staffId}/resend-invite", { params: { path: { staffId: id } } }), "We couldn't send the invite.", "Invite sent.");
}

export async function changeStaffRole(_prev: ActionState, form: FormData): Promise<ActionState> {
  const id = idOf(form);
  const role = STAFF_ROLES.find((r) => r === form.get("role"));
  if (!id) return { ok: false, message: "That person could not be found." };
  if (!role) return { ok: false, errors: { role: "Pick a role." } };
  return send((token) => api(token).PATCH("/api/v1/staff/{staffId}/role", { params: { path: { staffId: id } }, body: { role } }), "We couldn't change this role.");
}

export async function deactivateStaff(_prev: ActionState, form: FormData): Promise<ActionState> {
  const id = idOf(form);
  if (!id) return { ok: false, message: "That person could not be found." };
  return send((token) => api(token).DELETE("/api/v1/staff/{staffId}", { params: { path: { staffId: id } } }), "We couldn't deactivate this account.");
}