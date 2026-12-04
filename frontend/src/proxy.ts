import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_SITE = "https://letsfly.lk";

function isCmsHost(hostname: string) {
  return hostname.toLowerCase().startsWith("cms.");
}

function isCmsPath(pathname: string) {
  return pathname === "/cms" || pathname.startsWith("/cms/") || pathname === "/login" || pathname.startsWith("/login/");
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  // The Host header, not nextUrl.hostname: behind nginx that one is always "localhost".
  const hostname = request.headers.get("host") ?? request.nextUrl.hostname;

  if (isCmsHost(hostname)) {
    if (pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.rewrite(url);
    }

    if (
      pathname.startsWith("/api") ||
      pathname.startsWith("/_next") ||
      pathname === "/favicon.ico" ||
      pathname.includes(".") ||
      isCmsPath(pathname)
    ) {
      return NextResponse.next();
    }

    return NextResponse.redirect(new URL(`${pathname}${search}`, PUBLIC_SITE), 308);
  }

  if (isCmsPath(pathname)) {
    return NextResponse.redirect(new URL(`${pathname}${search}`, "https://cms.letsfly.lk"), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
