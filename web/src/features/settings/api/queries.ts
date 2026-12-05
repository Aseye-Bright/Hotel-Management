import "server-only";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import type { Result, Settings } from "../types";

export async function fetchSettings(): Promise<Result<Settings>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/settings");
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load the settings.") };
  return { ok: true, data: body };
}