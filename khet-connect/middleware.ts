import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

// Routes that are public (no auth required)
const PUBLIC_PATHS = [
  "/",
  "/login",
  "/register",
  "/api/auth",
  "/api/market-price",
  "/api/listings",       // GET is public; mutations check auth in handlers
  "/api/collection-points",
];

// Role-based path prefixes
const ROLE_PATHS: Record<string, string[]> = {
  FARMER: ["/farmer"],
  HOTEL:  ["/hotel"],
  ADMIN:  ["/admin"],
};

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some(
    (p) => pathname === p || pathname.startsWith(p + "/") || pathname.startsWith(p + "?")
  );
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow Next.js internals and static assets
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.match(/\.(svg|png|jpg|jpeg|gif|webp|ico|css|js|woff|woff2)$/)
  ) {
    return NextResponse.next();
  }

  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  // Fetch session from Better Auth
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session?.user) {
    // Redirect unauthenticated users to login
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const role = (session.user as { role?: string }).role ?? "FARMER";

  // Check that the user's role matches the route prefix
  for (const [requiredRole, prefixes] of Object.entries(ROLE_PATHS)) {
    if (prefixes.some((p) => pathname.startsWith(p))) {
      if (role !== requiredRole) {
        // Redirect to their own dashboard
        const dashMap: Record<string, string> = {
          FARMER: "/farmer/dashboard",
          HOTEL:  "/hotel/dashboard",
          ADMIN:  "/admin/dashboard",
        };
        return NextResponse.redirect(new URL(dashMap[role] ?? "/login", request.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
