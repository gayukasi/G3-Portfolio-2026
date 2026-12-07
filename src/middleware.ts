import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Site-wide gate. Access is granted only via an httpOnly cookie that is set
 * server-side (see app/_gate). The password is checked in a server action and
 * never reaches the client — nothing about it is visible in DevTools.
 */
const COOKIE = "gk_access";
const SECRET = process.env.GATE_SECRET ?? "gk-dev-secret-token";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // The homepage renders for everyone (blurred, with the glass password modal on top),
  // so it and its own assets (/figma, /images) must be reachable without a cookie.
  if (pathname === "/" || pathname === "/unlock" || pathname.startsWith("/figma/") || pathname.startsWith("/images/")) {
    return NextResponse.next();
  }

  if (req.cookies.get(COOKIE)?.value === SECRET) {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
