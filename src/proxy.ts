import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import {
  detectLocaleFromAcceptLanguage,
  detectLocaleFromGeoHeaders,
  isValidLocale,
} from "./lib/i18n/detect-locale";
import { routing, type Locale } from "./i18n/routing";

const intlMiddleware = createMiddleware({
  ...routing,
  localeDetection: false,
});

const LOCALE_COOKIE = "NEXT_LOCALE";

function setLocaleCookie(response: NextResponse, locale: Locale) {
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
}

function pathnameLocale(pathname: string): Locale | undefined {
  return routing.locales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
}

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/panel/login") {
    const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
    const preferred =
      (isValidLocale(cookieLocale) ? cookieLocale : undefined) ??
      detectLocaleFromAcceptLanguage(request.headers.get("accept-language")) ??
      detectLocaleFromGeoHeaders(request.headers);

    const response = NextResponse.next();
    if (!isValidLocale(cookieLocale)) {
      setLocaleCookie(response, preferred);
    }
    return response;
  }

  const existingLocale = pathnameLocale(pathname);
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;

  if (!existingLocale && !isValidLocale(cookieLocale)) {
    const preferred = detectLocaleFromGeoHeaders(request.headers);
    if (preferred !== routing.defaultLocale) {
      const url = request.nextUrl.clone();
      url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
      const response = NextResponse.redirect(url);
      setLocaleCookie(response, preferred);
      return response;
    }
  }

  const response = intlMiddleware(request);
  const resolvedLocale =
    existingLocale ??
    (isValidLocale(cookieLocale) ? cookieLocale : detectLocaleFromGeoHeaders(request.headers));

  if (response instanceof NextResponse) {
    setLocaleCookie(response, resolvedLocale);
  }

  return response;
}

export const config = {
  matcher: ["/panel/login", "/((?!api|admin|panel|_next|_vercel|.*\\..*).*)"],
};
