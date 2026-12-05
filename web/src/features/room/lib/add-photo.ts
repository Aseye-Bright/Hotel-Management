import { confirmRoomImage, getUploadParams } from "../api/images";
import type { Out, RoomImage } from "../types";
import { uploadToCloudinary } from "./cloudinary";
import { checkFile } from "./images";

/** The whole 3-step flow for one photo: signed params, upload to Cloudinary, confirm with the server. */
export async function addPhoto(roomId: string, file: File): Promise<Out<RoomImage>> {
  const problem = checkFile(file);
  if (problem) return { ok: false, message: problem };

  const params = await getUploadParams(roomId);
  if (!params.ok) return params;

  let publicId: string;
  try {
    publicId = await uploadToCloudinary(file, params.data);
  } catch (e) {
    return { ok: false, message: e instanceof Error && e.message ? e.message : "The upload failed. Check your connection and try again." };
  }
  return confirmRoomImage(roomId, publicId);
}