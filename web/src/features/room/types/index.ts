import type { components } from "@/features/shared/api/schema";

export type Room = components["schemas"]["RoomResponse"];
export type RoomPage = components["schemas"]["PageResponseRoomResponse"];
export type RoomType = NonNullable<Room["type"]>;
export type RoomStatus = NonNullable<Room["status"]>;
export type RoomImage = components["schemas"]["MediaResponse"];
export type UploadParams = components["schemas"]["CloudinaryResponse"];

export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };
/** What the photo actions hand back. */
export type Out<T> = { ok: true; data: T } | { ok: false; message: string };

export type RoomFilters = { page: number; type?: RoomType; status?: RoomStatus; q?: string };

export type FieldName = "roomNumber" | "type" | "pricePerNight" | "capacity" | "description";
export type FieldErrors = Partial<Record<FieldName, string>>;

/** What a room form or action hands back. `values` lets a failed form keep what the person typed. `id` is the saved room. */
export type ActionState = {
  ok: boolean;
  id?: string;
  message?: string;
  errors?: FieldErrors;
  values?: Partial<Record<FieldName, string>>;
} | null;