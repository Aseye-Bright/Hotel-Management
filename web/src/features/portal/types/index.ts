import type { components } from "@/features/shared/api/schema";

export type Reservation = components["schemas"]["ReservationResponse"];
export type ReservationPage = components["schemas"]["PageResponseReservationResponse"];
export type Booking = components["schemas"]["BookingResponse"];
export type Instructions = components["schemas"]["PaymentInstructions"];
export type Payment = components["schemas"]["PaymentResponse"];
export type TripStatus = NonNullable<Reservation["status"]>;
export type PayStatus = NonNullable<Payment["status"]>;
export type Network = NonNullable<Instructions["network"]>;

export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };
export type ActionState = { ok: boolean; message?: string } | null;