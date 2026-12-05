import "server-only";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { PAGE_SIZE } from "../lib/constants";
import type { Result, StaffPage } from "../types";

export async function fetchStaff(page: number): Promise<Result<StaffPage>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/staff", { params: { query: { page, size: PAGE_SIZE, sort: ["createdAt,desc"] } } });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load the staff list.") };
  return { ok: true, data: body };
}