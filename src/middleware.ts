import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth0 } from "./lib/auth/auth0";
import { fetchConfig } from "./mock-data/config";
import { Config } from "./types/common";
import { PROTECTED_ROUTES } from "./app/route-constants";
import { ROOT_PATH, RETURN_TO_PARAM } from "./app/route-constants";

// Constants
const getLandingPageUrl = async (): Promise<string> => {
  const config: Config = await fetchConfig();
  return config.landingPageUrl;
};

// Helper to determine if a route is protected
function isProtected(pathname: string): boolean {
  return PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  try {
    const session = await auth0.getSession(request);
    const isAuthenticated = Boolean(session?.user);

    // ✅ Redirect authenticated users away from `/` to `/home`
    if (pathname === ROOT_PATH && isAuthenticated) {
      const homeUrl = new URL(await getLandingPageUrl(), request.url);
      return NextResponse.redirect(homeUrl);
    }

    // 🔒 Handle protected routes
    if (isProtected(pathname)) {
      if (!isAuthenticated) {
        const loginUrl = new URL(ROOT_PATH, request.url);
        loginUrl.searchParams.set(RETURN_TO_PARAM, pathname);
        return NextResponse.redirect(loginUrl);
      }
    }

    // 🔁 Default Auth0 middleware
    return await auth0.middleware(request);
  } catch (error) {
    console.error("Middleware error:", error);
    return new NextResponse("Internal server error", { status: 500 });
  }
}

// Matcher for non-static routes
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
