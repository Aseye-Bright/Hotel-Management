"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { ROOMS_PATH } from "../lib/constants";
import type { Out, RoomImage, UploadParams } from "../types";

type Reply = { response: Response; error?: unknown; data?: unknown };

async function call<T>(run: (token?: string) => Promise<Reply>, fallback: string, read: (body: unknown) => T, refresh = false): Promise<Out<T>> {
  const { access } = await getTokens();
  let out: Reply;
  try {
    out = await run(access);
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, message: errorMessage(out.error, fallback) };
  if (refresh) { revalidatePath(ROOMS_PATH); revalidatePath(`${ROOMS_PATH}/[id]`, "page"); }
  return { ok: true, data: read(out.data) };
}

const dataOf = (body: unknown) => (body as { data?: unknown } | undefined)?.data;

export async function listRoomImages(roomId: string): Promise<Out<RoomImage[]>> {
  return call(
    (token) => api(token).GET("/api/v1/rooms/{roomId}/images", { params: { path: { roomId } } }),
    "We couldn't load the photos.",
    (body) => (dataOf(body) as RoomImage[] | undefined) ?? [],
  );
}

/** Step 1: signed Cloudinary params for one upload. */
export async function getUploadParams(roomId: string): Promise<Out<UploadParams>> {
  const r = await call(
    (token) => api(token).POST("/api/v1/rooms/{roomId}/images/upload-params", { params: { path: { roomId } } }),
    "We couldn't start the upload.",
    (body) => dataOf(body) as UploadParams | undefined,
  );
  if (!r.ok) return r;
  if (!r.data) return { ok: false, message: "We couldn't start the upload." };
  return { ok: true, data: r.data };
}

/** Step 3: tell the server the photo is on Cloudinary so it can verify and save it. */
export async function confirmRoomImage(roomId: string, publicId: string): Promise<Out<RoomImage>> {
  const r = await call(
    (token) => api(token).POST("/api/v1/rooms/{roomId}/images", { params: { path: { roomId } }, body: { publicId } }),
    "We couldn't save this photo.",
    (body) => dataOf(body) as RoomImage | undefined,
    true,
  );
  if (!r.ok) return r;
  if (!r.data) return { ok: false, message: "We couldn't save this photo." };
  return { ok: true, data: r.data };
}

export async function setRoomCover(roomId: string, mediaId: string): Promise<Out<null>> {
  return call(
    (token) => api(token).PATCH("/api/v1/rooms/{roomId}/images/{mediaId}/cover", { params: { path: { roomId, mediaId } } }),
    "We couldn't change the cover photo.",
    () => null,
    true,
  );
}

export async function deleteRoomImage(roomId: string, mediaId: string): Promise<Out<null>> {
  return call(
    (token) => api(token).DELETE("/api/v1/rooms/{roomId}/images/{mediaId}", { params: { path: { roomId, mediaId } } }),
    "We couldn't delete this photo.",
    () => null,
    true,
  );
}