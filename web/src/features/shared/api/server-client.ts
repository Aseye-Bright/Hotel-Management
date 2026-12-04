import "server-only";
import createClient from "openapi-fetch";
import type { paths } from "./schema";

/** Typed client for the Spring Boot backend. Server-side only (reads API_BASE_URL). */
export function api(token?: string) {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error("API_BASE_URL is not set. Add it to .env.local");
  }
  return createClient<paths>({
    baseUrl,
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
}
