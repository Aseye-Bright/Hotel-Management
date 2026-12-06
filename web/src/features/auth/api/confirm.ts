import "server-only";
import { api } from "@/features/shared/api/server-client";
import { NETWORK_ERROR, errorMessage } from "../lib/errors";

export async function confirmEmailChange(token: string): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const { response, error } = await api().GET("/api/v1/auth/confirm-email", {
      params: { query: { token } },
    });
    if (!response.ok) {
      return { ok: false, error: errorMessage(error, "This confirmation link is invalid or has expired.") };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: NETWORK_ERROR };
  }
}