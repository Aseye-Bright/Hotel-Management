import "server-only";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import type { Result, Room, RoomImage } from "../types";

export async function fetchRoom(id: string): Promise<Result<Room>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/rooms/{roomId}", { params: { path: { roomId: id } } });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load this room.") };
  return { ok: true, data: body };
}

export async function fetchRoomImages(id: string): Promise<Result<RoomImage[]>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/rooms/{roomId}/images", { params: { path: { roomId: id } } });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load the photos.") };
  return { ok: true, data: out.data?.data ?? [] };
}