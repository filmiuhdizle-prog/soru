import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const PUBLIC_PATHS = ["/", "/pricing", "/login", "/register", "/forgot-password", "/onboarding", "/yasal"];
const AUTH_ENTRY_PATHS = ["/login", "/register"];

function isPublicPath(pathname: string) {
  return PUBLIC_PATHS.some((path) => (
    path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`)
  ));
}

function isPlaceholderSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  return url.includes("xxx") || url === "";
}

function hasSupabaseAuthCookie(request: NextRequest) {
  return request.cookies.getAll().some((cookie) => {
    const name = cookie.name.toLocaleLowerCase("tr-TR");
    return name.startsWith("sb-") && name.includes("auth-token");
  });
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isDemoSession = request.cookies.get("demo_session")?.value === "active" && !hasSupabaseAuthCookie(request);

  if (isDemoSession || isPlaceholderSupabase()) {
    if (isDemoSession && AUTH_ENTRY_PATHS.some((p) => pathname.startsWith(p))) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    if (!isDemoSession && !isPublicPath(pathname) && pathname !== "/") {
      return NextResponse.redirect(loginRedirectUrl(request));
    }
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !isPublicPath(pathname) && pathname !== "/") {
    return NextResponse.redirect(loginRedirectUrl(request));
  }

  if (user && AUTH_ENTRY_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

function loginRedirectUrl(request: NextRequest) {
  const url = new URL("/login", request.url);
  const next = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  if (next && next !== "/login") url.searchParams.set("next", next);
  return url;
}
