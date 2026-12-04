import type { components } from "@/features/shared/api/schema";

export type TokenResponse = components["schemas"]["TokenResponse"];

export const ACCESS_COOKIE = "hm_access";
export const REFRESH_COOKIE = "hm_refresh";

const ACCESS_FALLBACK_SECONDS = 15 * 60;
const REFRESH_FALLBACK_SECONDS = 30 * 24 * 60 * 60;

function jwtExpiry(token: string): number | null {
  try {
    const payload = token.split(".")[1];
    const json = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
    return typeof json.exp === "number" ? json.exp : null;
  } catch {
    return null;
  }
}

function secondsLeft(token: string, fallback: number): number {
  const exp = jwtExpiry(token);
  if (exp === null) return fallback;
  return Math.max(0, Math.floor(exp - Date.now() / 1000) - 10);
}

function options(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}

/** The cookies to set for a fresh token pair. Shared by server actions and the proxy. */
export function sessionCookies(token: TokenResponse) {
  const list: { name: string; value: string; options: ReturnType<typeof options> }[] = [];
  if (token.access) {
    list.push({
      name: ACCESS_COOKIE,
      value: token.access,
      options: options(secondsLeft(token.access, ACCESS_FALLBACK_SECONDS)),
    });
  }
  if (token.refresh) {
    list.push({
      name: REFRESH_COOKIE,
      value: token.refresh,
      options: options(secondsLeft(token.refresh, REFRESH_FALLBACK_SECONDS)),
    });
  }
  return list;
}
