export const MAX_IMAGES = 8;
export const MAX_MB = 10;
export const ACCEPT = "image/jpeg,image/png,image/webp";

/** Returns a reason the file cannot be used, or undefined when it is fine. */
export function checkFile(file: File): string | undefined {
  if (!ACCEPT.split(",").includes(file.type)) return "Use a JPG, PNG or WebP image.";
  if (file.size > MAX_MB * 1024 * 1024) return `Keep photos under ${MAX_MB} MB.`;
  return undefined;
}