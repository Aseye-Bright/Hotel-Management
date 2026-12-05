// hm:dash-v1
import type { NextRequest } from "next/server";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { getUser } from "@/features/auth/lib/user";

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Admin-only CSV download. The access token is httpOnly, so the browser can't call the backend itself. */
export async function GET(request: NextRequest) {
  const user = await getUser();
  if (user?.role !== "ADMIN") return new Response("Forbidden", { status: 403 });

  const sp = request.nextUrl.searchParams;
  const from = sp.get("from") ?? undefined;
  const to = sp.get("to") ?? undefined;
  if ((from && !DAY.test(from)) || (to && !DAY.test(to))) return new Response("Bad date range", { status: 400 });

  const { access } = await getTokens();
  try {
    const { data, response } = await api(access).GET("/api/v1/dashboard/overview/export", {
      params: { query: { from, to } },
      parseAs: "text",
    });
    if (!response.ok || typeof data !== "string") {
      return new Response("The export failed.", { status: response.status || 502 });
    }
    return new Response(data, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="overview-${from ?? "start"}-to-${to ?? "today"}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return new Response("The server can't be reached.", { status: 502 });
  }
}
