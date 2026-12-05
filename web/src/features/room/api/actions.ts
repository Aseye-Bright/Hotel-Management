"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { ROOMS_PATH, ROOM_TYPES, SETTABLE_STATUSES } from "../lib/constants";
import type { ActionState, FieldErrors, FieldName, RoomStatus } from "../types";

type Reply = { response: Response; error?: unknown; data?: unknown };

async function send(run: (token?: string) => Promise<Reply>, fallback: string): Promise<ActionState> {
  const { access } = await getTokens();
  let out: Reply;
  try {
    out = await run(access);
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, message: errorMessage(out.error, fallback) };
  revalidatePath(ROOMS_PATH); revalidatePath(`${ROOMS_PATH}/[id]`, "page");
  const saved = (out.data as { data?: { id?: string } } | undefined)?.data;
  return { ok: true, id: saved?.id };
}

/** Creates a room, or updates it when the form carries an `id`. */
export async function saveRoom(_prev: ActionState, form: FormData): Promise<ActionState> {
  const text = (k: FieldName | "id") => String(form.get(k) ?? "").trim();
  const id = text("id");
  const roomNumber = text("roomNumber");
  const type = ROOM_TYPES.find((t) => t === form.get("type"));
  const pricePerNight = Number(text("pricePerNight"));
  const capacity = Number(text("capacity"));
  const description = text("description");

  const values = { roomNumber, type: type ?? "", pricePerNight: text("pricePerNight"), capacity: text("capacity"), description };
  const errors: FieldErrors = {};
  if (!roomNumber) errors.roomNumber = "Enter the room number.";
  if (!type) errors.type = "Pick a room type.";
  if (!Number.isFinite(pricePerNight) || pricePerNight <= 0) errors.pricePerNight = "Enter a price above zero.";
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 20) errors.capacity = "Enter a whole number from 1 to 20.";
  if (!type || Object.keys(errors).length > 0) return { ok: false, errors, values };

  const result = id
    ? await send(
        (token) =>
          api(token).PUT("/api/v1/rooms/{roomId}", {
            params: { path: { roomId: id } },
            body: { roomNumber, type, pricePerNight, capacity, description },
          }),
        "We couldn't save this room.",
      )
    : await send(
        (token) =>
          api(token).POST("/api/v1/rooms", {
            body: { roomNumber, type, pricePerNight, capacity, description: description || undefined },
          }),
        "We couldn't add this room.",
      );
  return result?.ok ? result : { ...result, ok: false, values };
}

export async function deleteRoom(_prev: ActionState, form: FormData): Promise<ActionState> {
  const id = String(form.get("id") ?? "");
  if (!id) return { ok: false, message: "That room could not be found." };
  return send((token) => api(token).DELETE("/api/v1/rooms/{roomId}", { params: { path: { roomId: id } } }), "We couldn't delete this room.");
}

export async function changeRoomStatus(roomId: string, status: RoomStatus): Promise<ActionState> {
  if (!SETTABLE_STATUSES.includes(status)) return { ok: false, message: "That status is set automatically." };
  return send(
    (token) => api(token).PATCH("/api/v1/rooms/{roomId}/status", { params: { path: { roomId } }, body: { status } }),
    "We couldn't change this room's status.",
  );
}