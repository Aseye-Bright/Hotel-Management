import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, REFRESH_COOKIE, sessionCookies, type TokenResponse } from "@/features/auth/lib/cookies";
import { GUEST_ONLY_PATHS, PROTECTED_PREFIXES } from "@/features/auth/lib/redirects";

async function refreshTokens(refreshToken: string): Promise<TokenResponse | null> {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) return null;
  try {
    const res = await fetch(`${baseUrl}/api/v1/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { data?: TokenResponse };
    return body.data?.access ? body.data : null;
  } catch {
    return null;
  }
}

const matches = (pathname: string, base: string) => pathname === base || pathname.startsWith(`${base}/`);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  let access = request.cookies.get(ACCESS_COOKIE)?.value;
  let refreshed: TokenResponse | null = null;
  let refreshFailed = false;

  // Access token expired (its cookie is gone) but a refresh token is left: renew quietly.
  if (!access && refreshToken) {
    refreshed = await refreshTokens(refreshToken);
    if (refreshed?.access) access = refreshed.access;
    else refreshFailed = true;
  }

  const signedIn = Boolean(access);
  let response: NextResponse;

  if (!signedIn && PROTECTED_PREFIXES.some((p) => matches(pathname, p))) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", pathname + request.nextUrl.search);
    response = NextResponse.redirect(url);
  } else if (signedIn && GUEST_ONLY_PATHS.some((p) => matches(pathname, p))) {
    response = NextResponse.redirect(new URL("/", request.url));
  } else if (refreshed) {
    // Let this request's render see the new tokens too, not just the next one.
    for (const c of sessionCookies(refreshed)) request.cookies.set(c.name, c.value);
    response = NextResponse.next({ request });
  } else {
    response = NextResponse.next();
  }

  if (refreshed) {
    for (const c of sessionCookies(refreshed)) response.cookies.set(c.name, c.value, c.options);
  } else if (refreshFailed) {
    response.cookies.delete(REFRESH_COOKIE);
  }
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
