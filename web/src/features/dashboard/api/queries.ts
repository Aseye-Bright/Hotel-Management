// hm:dash-v1
import "server-only";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import type { OverviewResponse, Result, TodayResponse } from "../types";

type Call<T> = { data?: { data?: T }; response: Response; error?: unknown };

async function call<T>(run: (token?: string) => Promise<Call<T>>, fallback: string): Promise<Result<T>> {
  const { access } = await getTokens();
  let out: Call<T>;
  try {
    out = await run(access);
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  // The session is gone or rejected: clear it and sign in again.
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) {
    return { ok: false, status: out.response.status, message: errorMessage(out.error, fallback) };
  }
  return { ok: true, data: body };
}

export function fetchToday() {
  return call<TodayResponse>((token) => api(token).GET("/api/v1/dashboard/today"), "We couldn't load today's board.");
}

export function fetchOverview(range: { from: string; to: string; preset: { granularity: "DAY" | "MONTH" } }) {
  return call<OverviewResponse>(
    (token) =>
      api(token).GET("/api/v1/dashboard/overview", {
        params: { query: { from: range.from, to: range.to, granularity: range.preset.granularity } },
      }),
    "We couldn't load the overview.",
  );
}
