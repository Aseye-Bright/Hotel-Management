// hm:shell-v1
import "server-only";
import { cookies } from "next/headers";
import type { Role } from "@/features/shared/constants/nav";

/** Non-secret display info about the signed-in user (from the login response). httpOnly, read on the server. */
export const USER_COOKIE = "hm_user";

export type SessionUser = {
  id?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  picture?: string;
  role?: Role;
};

type UserInfo = {
  id?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  picture?: string;
  role?: string;
};

const ROLES: string[] = ["ADMIN", "RECEPTIONIST", "GUEST"];

export async function setUser(info?: UserInfo | null) {
  if (!info) return;
  const user: SessionUser = {
    id: info.id,
    email: info.email,
    firstName: info.firstName,
    lastName: info.lastName,
    picture: info.picture,
    role: info.role && ROLES.includes(info.role) ? (info.role as Role) : undefined,
  };
  const store = await cookies();
  store.set(USER_COOKIE, JSON.stringify(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearUser() {
  const store = await cookies();
  store.delete(USER_COOKIE);
}

export async function getUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const raw = store.get(USER_COOKIE)?.value;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as SessionUser;
    if (!parsed.role || !ROLES.includes(parsed.role)) return null;
    return parsed;
  } catch {
    return null;
  }
}
