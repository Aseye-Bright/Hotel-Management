import "server-only";
import { api } from "@/features/shared/api/server-client";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { PUBLIC_PAGE_SIZE } from "../lib/constants";
import type { PublicFilters, PublicRoomDetail, PublicRoomPage, Result, Stay } from "../types";

/** Public endpoints: no token is sent, so a stale session can never break browsing. */
export async function fetchPublicRooms(f: PublicFilters, size: number = PUBLIC_PAGE_SIZE): Promise<Result<PublicRoomPage>> {
  let out;
  try {
    out = await api().GET("/api/v1/public/rooms", {
      params: {
        query: {
          page: f.page,
          size,
          type: f.type,
          guests: f.guests,
          minPrice: f.minPrice,
          maxPrice: f.maxPrice,
          checkInDate: f.checkInDate,
          checkOutDate: f.checkOutDate,
        },
      },
    });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  const body = out.data?.data;
  if (!out.response.ok || !body) {
    return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load the rooms.") };
  }
  return { ok: true, data: body };
}

export async function fetchPublicRoom(id: string, stay: Stay): Promise<Result<PublicRoomDetail>> {
  let out;
  try {
    out = await api().GET("/api/v1/public/rooms/{roomId}", {
      params: { path: { roomId: id }, query: { checkInDate: stay.checkInDate, checkOutDate: stay.checkOutDate } },
    });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  const body = out.data?.data;
  if (!out.response.ok || !body) {
    return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load this room.") };
  }
  return { ok: true, data: body };
}