import type { components } from "@/features/shared/api/schema";

export type Reservation = components["schemas"]["ReservationResponse"];
export type ReservationPage = components["schemas"]["PageResponseReservationResponse"];
export type ResStatus = NonNullable<Reservation["status"]>;
export type AvailableRoom = components["schemas"]["RoomResponse"];
export type GuestHit = components["schemas"]["GuestResponse"];

export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };

export type ResFilters = {
  page: number;
  status?: ResStatus;
  /** yyyy-MM-dd */
  from?: string;
  to?: string;
  guestId?: string;
  roomId?: string;
  /** Free-text guest name search. */
  guestName?: string;
};

export type ActionState = { ok: boolean; message?: string } | null;
export type ResAction = "check-in" | "check-out" | "cancel";