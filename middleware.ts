import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isOnLoginPage = req.nextUrl.pathname === "/login";
  const isOnRootPage = req.nextUrl.pathname === "/";

  // Allow access to API routes and static files
  if (
    req.nextUrl.pathname.startsWith("/api") ||
    req.nextUrl.pathname.startsWith("/_next") ||
    req.nextUrl.pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Redirect to dashboard if logged in and trying to access login or root
  if (isLoggedIn && (isOnLoginPage || isOnRootPage)) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Redirect to login if not logged in and trying to access protected routes
  if (!isLoggedIn && !isOnLoginPage && !isOnRootPage) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
