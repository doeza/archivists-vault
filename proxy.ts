// proxy.ts
// Network-boundary auth for the Archivist's Vault.
//
// Protects the /admin surface. Everything else is public per product-req.

import { NextResponse, type NextRequest } from "next/server";
import { verify } from "@/lib/jwt";
import { SESSION_COOKIE } from "@/lib/session";

export function proxy(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = verify(token);

  if (!session || session.role !== "admin") {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  // Only gate the admin surface. Everything else is intentionally public.
  matcher: ["/admin/:path*"],
};
