import type { components } from "@/features/shared/api/schema";

export type PublicRoom = components["schemas"]["PublicRoomResponse"];
export type PublicRoomPage = components["schemas"]["PageResponsePublicRoomResponse"];
export type PublicRoomDetail = components["schemas"]["PublicRoomDetailResponse"];
export type RoomType = NonNullable<PublicRoom["type"]>;

export type PublicFilters = {
  page: number;
  type?: RoomType;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  checkInDate?: string;
  checkOutDate?: string;
};

/** The part of a search that follows the guest from the list to a room and on to booking. */
export type Stay = Pick<PublicFilters, "checkInDate" | "checkOutDate" | "guests">;

export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };