/** Where each role lands after signing in. Adjust once the app shell exists. */
export function homeFor(role?: string): string {
  return role === "GUEST" ? "/portal" : "/dashboard";
}

/** Only allow same-site relative paths in the ?next= param. */
export function safeNext(next?: string | null): string | undefined {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return undefined;
  return next;
}

/** Routes that need a signed-in user. */
export const PROTECTED_PREFIXES = ["/dashboard", "/portal"];

/** Routes a signed-in user has no reason to see. */
export const GUEST_ONLY_PATHS = ["/login", "/register", "/forgot-password"];
