import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "@/lib/auth";
import { isAllowedPath } from "@/lib/rbac";

const publicPaths = ["/signin", "/signup"];
const publicApiPaths = ["/api/auth/login", "/api/auth/register"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("dms_token")?.value;

  const decodeJwt = (jwt: string) => {
    try {
      const payload = jwt.split(".")[1];
      if (!payload) return null;
      const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
      const padded =
        base64 + "=".repeat((4 - (base64.length % 4 || 4)) % 4);
      const json = atob(padded);
      return JSON.parse(json) as { userId?: string; role?: string; email?: string };
    } catch {
      return null;
    }
  };

  if (pathname.startsWith("/api")) {
    const isPublic = publicApiPaths.some((path) => pathname.startsWith(path));
    if (!isPublic && !token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (!isPublic && token) {
      const verified = verifyToken(token);
      const payload = verified ?? decodeJwt(token);
      if (!payload || !payload.role) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      if (!isAllowedPath(pathname, payload.role as any, true)) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    }
    return NextResponse.next();
  }

  if (publicPaths.some((path) => pathname.startsWith(path))) {
    if (token) {
      const payload = verifyToken(token) ?? decodeJwt(token);
      if (!payload) {
        const response = NextResponse.next();
        response.cookies.delete("dms_token");
        return response;
      }
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }
  const payload = verifyToken(token) ?? decodeJwt(token);
  if (!payload || !payload.role) {
    const response = NextResponse.redirect(new URL("/signin", request.url));
    response.cookies.delete("dms_token");
    return response;
  }
  if (!isAllowedPath(pathname, payload.role as any, false)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|images|public).*)"],
};
