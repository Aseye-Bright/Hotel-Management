import "server-only";
import { getTokens } from "@/features/auth/lib/session";
import { getUser, type SessionUser } from "@/features/auth/lib/user";

/** The signed-in user, or null. Needs a live session cookie as well as the display cookie, so a stale one never shows as signed in. */
export async function getViewer(): Promise<SessionUser | null> {
  const { access, refresh } = await getTokens();
  if (!access && !refresh) return null;
  return getUser();
}