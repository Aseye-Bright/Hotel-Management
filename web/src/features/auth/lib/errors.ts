export const NETWORK_ERROR = "We couldn't reach the server. Please try again in a moment.";

/** Pulls a readable message out of whatever error body the backend sent. */
export function errorMessage(error: unknown, fallback: string): string {
  if (typeof error === "string") {
    const text = error.trim();
    return text && text.length < 200 ? text : fallback;
  }
  if (error && typeof error === "object") {
    const body = error as Record<string, unknown>;
    for (const key of ["msg", "message", "detail", "error", "title"]) {
      const value = body[key];
      if (typeof value === "string" && value.trim()) return value;
    }
  }
  return fallback;
}
