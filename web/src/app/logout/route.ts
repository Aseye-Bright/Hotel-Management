// hm:shell-v1
import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, REFRESH_COOKIE } from "@/features/auth/lib/cookies";
import { USER_COOKIE } from "@/features/auth/lib/user";

/** Clears the session and sends the visitor to /login. Used when a session has no user info yet. */
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", request.url));
  response.cookies.delete(ACCESS_COOKIE);
  response.cookies.delete(REFRESH_COOKIE);
  response.cookies.delete(USER_COOKIE);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
