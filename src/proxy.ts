import { NextResponse, type NextRequest } from "next/server";
import type { Locale } from "@/interfaces";
import { defaultLocale, isLocale, locales } from "@/lib/i18n";

/** First supported language in the browser's Accept-Language list. */
function preferredLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
  for (const part of header.split(",")) {
    const code = part.split(";")[0].trim().slice(0, 2).toLowerCase();
    if (isLocale(code)) return code;
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, files with an extension, and paths already under a language,
  // so the language pages are served straight from the cache without running this.
  matcher: ["/((?!_next|en(?:/|$)|ar(?:/|$)|.*\\..*).*)"],
};
