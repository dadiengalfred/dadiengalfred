import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isAuthRoute = req.nextUrl.pathname.startsWith("/api/auth");
  const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");
  const isApiProjectRoute = req.nextUrl.pathname.startsWith("/api/projects");

  // Allow Auth API routes
  if (isAuthRoute) {
    return null;
  }

  // Protect Admin Dashboard
  if (isAdminRoute) {
    if (!isLoggedIn) {
      return Response.redirect(new URL("/login", req.nextUrl));
    }
  }

  // Protect Project API methods (allow GET, block others)
  if (isApiProjectRoute) {
    if (req.method !== "GET" && !isLoggedIn) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
  }

  return null;
});

// Optionally, don't invoke Middleware on some paths
export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
