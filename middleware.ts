import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import {
  ADMIN_ROUTE_PATTERNS,
  PUBLIC_ROUTE_PATTERNS,
} from "@/shared/config/route-patterns";

const isPublicRoute = createRouteMatcher(PUBLIC_ROUTE_PATTERNS);
const isAdminRoute = createRouteMatcher(ADMIN_ROUTE_PATTERNS);

// Clerk rejects session tokens issued more than 5s in the future. If the dev
// machine's clock lags behind Clerk's, every fresh token fails that check and
// the session refresh loops, so tolerate clock drift in development.
const clerkOptions = {
  clockSkewInMs: process.env.NODE_ENV === "development" ? 60_000 : undefined,
};

export default clerkMiddleware((auth, req) => {
  const { sessionClaims } = auth();
  const isAdminUser = sessionClaims?.metadata?.role === "admin";

  if (isAdminRoute(req) && !isAdminUser) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (!isPublicRoute(req)) {
    auth().protect();
  }
}, clerkOptions);

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
    // Always run for Clerk-specific frontend API routes
    "/__clerk/(.*)",
  ],
};
