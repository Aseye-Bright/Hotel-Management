import type { UploadParams } from "../types";

/** Step 2: send the file straight from the browser to Cloudinary with the signed params. Returns Cloudinary's public id. */
export async function uploadToCloudinary(file: File, p: UploadParams): Promise<string> {
  const body = new FormData();
  body.set("file", file);
  body.set("api_key", p.apiKey ?? "");
  body.set("timestamp", String(p.timeStamp ?? ""));
  body.set("signature", p.signature ?? "");
  if (p.uploadPreset) body.set("upload_preset", p.uploadPreset);
  if (p.customPublicId) body.set("public_id", p.customPublicId);
  if (p.assetFolder) body.set("asset_folder", p.assetFolder);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${p.cloudName}/image/upload`, { method: "POST", body });
  const json = (await res.json().catch(() => null)) as { public_id?: string; error?: { message?: string } } | null;
  if (!res.ok || !json?.public_id) throw new Error(json?.error?.message ?? "The upload failed.");
  return json.public_id;
}