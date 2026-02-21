import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isAuthenticated, COOKIE_NAME } from "@/lib/auth";

export function middleware(request: NextRequest) {
  const cookie = request.cookies.get(COOKIE_NAME)?.value;
  const authenticated = isAuthenticated(cookie);

  const isAdminPage =
    request.nextUrl.pathname.startsWith("/admin") &&
    !request.nextUrl.pathname.startsWith("/admin/login");

  const isProtectedApi =
    request.nextUrl.pathname.startsWith("/api/applicants") ||
    request.nextUrl.pathname === "/api/seed";

  if (isAdminPage && !authenticated) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("from", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isProtectedApi && !authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/applicants", "/api/applicants/:path*", "/api/seed"],
};
