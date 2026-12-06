export const NETWORK_ERROR = "We couldn't reach the server. Please try again in a moment.";

/** "Error occurred: BAD_REQUEST", "BAD_REQUEST", "Bad Request" and friends only name the kind of error, never the reason. */
const isGeneric = (s: string) =>
  /^error occurred\b/i.test(s) ||
  /^[A-Z][A-Z_ ]{2,}$/.test(s) ||
  /^(bad request|internal server error|not found|forbidden|unauthorized|conflict|unprocessable entity|validation (failed|error))\.?$/i.test(s);

const label = (key: string) => {
  const words = key
    .replace(/[_\-.]+/g, " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .trim()
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/** Flattens the backend's `data` field (a string, a list, or a field-to-message map) into readable lines. */
function lines(value: unknown, key?: string, depth = 0): string[] {
  if (value === null || value === undefined || depth > 3) return [];
  if (typeof value === "string") {
    const text = value.trim();
    if (!text || isGeneric(text)) return [];
    return [key && !/^\d+$/.test(key) ? `${label(key)}: ${text}` : text];
  }
  if (Array.isArray(value)) return value.flatMap((v) => lines(v, key, depth + 1));
  if (typeof value === "object") {
    const obj = value as Record<string, unknown>;
    const direct = obj.message ?? obj.defaultMessage ?? obj.detail;
    if (typeof direct === "string") return lines(direct, typeof obj.field === "string" ? obj.field : key, depth + 1);
    return Object.entries(obj).flatMap(([k, v]) => lines(v, k, depth + 1));
  }
  return [];
}

function summarize(items: string[]): string {
  const unique = Array.from(new Set(items)).filter((s) => s.length <= 300);
  const shown = unique.slice(0, 3).map((s) => (/[.!?]$/.test(s) ? s : `${s}.`));
  const extra = unique.length - shown.length;
  return shown.join(" ") + (extra > 0 ? ` (+${extra} more)` : "");
}

/**
 * Pulls a readable message out of whatever error body the backend sent.
 * The backend puts the real reason in `data`; `msg` only names the kind of error, so `data` wins
 * and a generic `msg` is never shown on its own.
 */
export function errorMessage(error: unknown, fallback: string): string {
  if (typeof error === "string") {
    const text = error.trim();
    return text && text.length < 200 && !isGeneric(text) ? text : fallback;
  }
  if (error && typeof error === "object") {
    const body = error as Record<string, unknown>;
    const detail = summarize(lines(body.data));
    if (detail) return detail;
    for (const key of ["msg", "message", "detail", "error", "title"]) {
      const value = body[key];
      if (typeof value === "string" && value.trim() && !isGeneric(value.trim())) return value.trim();
    }
  }
  return fallback;
}