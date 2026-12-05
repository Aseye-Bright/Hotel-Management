import "server-only";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { PAGE_SIZE } from "../lib/constants";
import type { Result, RoomFilters, RoomPage } from "../types";

export async function fetchRooms(f: RoomFilters): Promise<Result<RoomPage>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/rooms", {
      params: { query: { page: f.page, size: PAGE_SIZE, type: f.type, status: f.status, roomNumber: f.q } },
    });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  // The session is gone or rejected: clear it and sign in again.
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) {
    return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load the rooms.") };
  }
  return { ok: true, data: body };
}