import "server-only";
import { cookies } from "next/headers";
import { ACCESS_COOKIE, REFRESH_COOKIE, sessionCookies, type TokenResponse } from "./cookies";

export async function setSession(token: TokenResponse) {
  const store = await cookies();
  for (const c of sessionCookies(token)) store.set(c.name, c.value, c.options);
}

export async function clearSession() {
  const store = await cookies();
  store.delete(ACCESS_COOKIE);
  store.delete(REFRESH_COOKIE);
}

export async function getTokens() {
  const store = await cookies();
  return {
    access: store.get(ACCESS_COOKIE)?.value,
    refresh: store.get(REFRESH_COOKIE)?.value,
  };
}
