import "server-only";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { PAGE_SIZE } from "../lib/constants";
import type { AuditFilters, AuditPage, Result } from "../types";

export async function fetchAudits(f: AuditFilters): Promise<Result<AuditPage>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/audits", {
      params: { query: { page: f.page, size: PAGE_SIZE, sort: ["createdAt,desc"], action: f.action, email: f.email, fullName: f.name } },
    });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load the audit log.") };
  return { ok: true, data: body };
}