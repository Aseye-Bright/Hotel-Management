import "server-only";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { PAGE_SIZE } from "../lib/constants";
import type { GuestFilters, GuestPage, Result } from "../types";

export async function fetchGuests(f: GuestFilters): Promise<Result<GuestPage>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/guests", {
      params: { query: { page: f.page, size: PAGE_SIZE, ...(f.q ? { [f.by]: f.q } : {}) } },
    });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  // The session is gone or rejected: clear it and sign in again.
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) {
    return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load the guests.") };
  }
  return { ok: true, data: body };
}