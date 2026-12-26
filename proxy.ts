import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale } from "@/utils/locale";
import { INDEXNOW_KEY_PATH } from "@/config/indexnow";
import { MOVED_PATHS } from "@/config/moved-paths";
import { resolveInternalPath, resolveLocalePublicPath, stripLocaleFromPath } from "@/utils/locale-path";
import { consumeFixedWindowRateLimit } from "@/utils/rate-limit";
import { resolveApiRateLimitRule } from "@/utils/api-rate-limit-policy";

const PUBLIC_FILE = /\.(.*)$/;
const ONE_YEAR = 60 * 60 * 24 * 365;
const GONE_EXACT_PATHS = new Set(["/&", "/$", "/%26", "/%24"]);
const GONE_BLOG_SLUGS = new Set([
  "haftalik-blog-planlama",
  "teknik-icerik-basliklari",
  "icerik-altyapisina-hizli-giris",
  "muhendislik-hesaplama-surecleri",
]);
const REDIRECT_TAG_DESTINATIONS: Record<string, string> = {
  paslanmaz: "/guides/korozyon-direnci-paslanmaz-celik-secimi",
  "sekil-degistirme": "/tools/simple-stress",
};

const createGoneResponse = () =>
  new NextResponse("410 Gone", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=86400",
    },
  });
const REDIRECT_BLOG_SLUGS: Record<string, string> = {
  "darcy-weisbach-denklemi-boru-basinc-kaybi": "darcy-weisbach-boru-basinc-kaybi",
  "l10-rulman-omru-nedir-nasil-hesaplanir": "rulman-omru-l10-iso-281",
  "civata-on-yuk-kuvveti-nedir": "civata-on-yuku-vdi-2230",
  "iso-898-1-civata-standartlari": "civata-mukavemet-siniflari-8-8-10-9-12-9",
  "excel-mi-torqyx-mi": "excel-ile-muhendislik-hesabi-yapmanin-7-riski",
};
const CANONICAL_HOST = "torqyx.com";
const REDIRECT_SOURCE_HOSTS = new Set([
  "www.torqyx.com",
  "torqyx.xyz",
  "www.torqyx.xyz",
  "torqyx.vercel.app",
]);
const REDIRECT_GUIDE_TO_BLOG_SLUGS: Record<string, string> = {
  "darcy-weisbach-ve-surtunme-faktoru-rehberi": "darcy-weisbach-boru-basinc-kaybi",
  "boru-capi-seciminde-hiz-ve-basinc-dengesi": "boru-capi-seciminde-hiz-ve-basinc-dengesi",
};
const LOCALE_PREFIXED_PATHS = ["/tools", "/project-hub", "/quality-tools", "/materials", "/projects"];
const LOCALE_PRESERVE_PATHS = new Set([
  "/tools/gear-design",
  "/kullanim-sartlari",
]);
const LOCALE_PRESERVE_PREFIXES = ["/project-hub", "/materials", "/projects"];

const toLocalePath = (locale: "tr" | "en", pathname: string) => (pathname === "/" ? `/${locale}` : `/${locale}${pathname}`);

const getPreferredLocale = (request: NextRequest) => {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  return isLocale(cookieLocale) ? cookieLocale : DEFAULT_LOCALE;
};

const normalizeHostname = (host: string) => host.trim().toLowerCase().replace(/:\d+$/u, "");

const getRequestHostname = (request: NextRequest) => {
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0];
  const host = forwardedHost || request.headers.get("host") || request.nextUrl.hostname;
  return normalizeHostname(host);
};

const isProductionDeployment = () => process.env.VERCEL_ENV === "production";

const shouldRedirectToCanonicalHost = (hostname: string) =>
  isProductionDeployment() && REDIRECT_SOURCE_HOSTS.has(hostname);

const getClientIp = (request: NextRequest) => {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstForwardedIp = forwardedFor.split(",")[0]?.trim();
    if (firstForwardedIp) {
      return firstForwardedIp;
    }
  }

  return (
    request.headers.get("x-real-ip") ??
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("true-client-ip") ??
    "unknown"
  );
};

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = getRequestHostname(request);

  if (shouldRedirectToCanonicalHost(hostname)) {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.protocol = "https:";
    canonicalUrl.hostname = CANONICAL_HOST;
    canonicalUrl.port = "";
    return NextResponse.redirect(canonicalUrl, 308);
  }

  if (pathname === "/logo.png") {
    const logoUrl = request.nextUrl.clone();
    logoUrl.pathname = "/images/logo.png";
    return NextResponse.redirect(logoUrl, 308);
  }

  // Crucial: bypass middleware completely for crawler and system verification files
  if (pathname === "/tr/changelog/feed.xml" || pathname === "/en/changelog/feed.xml") {
    const feedUrl = request.nextUrl.clone();
    feedUrl.pathname = "/changelog/feed.xml";
    return NextResponse.redirect(feedUrl, 308);
  }

  if (
    pathname === "/ads.txt" ||
    pathname === "/robots.txt" ||
    pathname === "/llms.txt" ||
    pathname === INDEXNOW_KEY_PATH ||
    pathname === "/sitemap.xml" ||
    pathname === "/sitemap-tr.xml" ||
    pathname === "/sitemap-en.xml" ||
    /^\/sitemap.*\.xml$/i.test(pathname) ||
    pathname === "/feed.xml" ||
    pathname === "/changelog/feed.xml" ||
    pathname.startsWith("/.well-known/")
  ) {
    return NextResponse.next();
  }

  if (pathname === "/favicon.ico" && request.nextUrl.search) {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.search = "";
    return NextResponse.redirect(canonicalUrl, 308);
  }

  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  const baseForGone = stripLocaleFromPath(normalizedPathname);
  if (
    baseForGone === "/yazar" ||
    baseForGone.startsWith("/yazar/") ||
    baseForGone === "/author" ||
    baseForGone.startsWith("/author/")
  ) {
    const segmentCandidate = normalizedPathname.split("/")[1];
    const targetLocale = isLocale(segmentCandidate) ? segmentCandidate : DEFAULT_LOCALE;
    const targetUrl = request.nextUrl.clone();
    const targetPublicPath = resolveLocalePublicPath(targetLocale, "/hakkinda");
    targetUrl.pathname = toLocalePath(targetLocale, targetPublicPath);
    return NextResponse.redirect(targetUrl, 308);
  }
  if (
    baseForGone === "/community" ||
    baseForGone.startsWith("/community/") ||
    baseForGone === "/topluluk" ||
    baseForGone.startsWith("/topluluk/") ||
    baseForGone === "/forum" ||
    baseForGone.startsWith("/forum/") ||
    baseForGone === "/qa" ||
    baseForGone.startsWith("/qa/")
  ) {
    const segmentCandidate = normalizedPathname.split("/")[1];
    const targetLocale = isLocale(segmentCandidate) ? segmentCandidate : DEFAULT_LOCALE;
    const targetUrl = request.nextUrl.clone();
    const targetPublicPath = resolveLocalePublicPath(targetLocale, "/faq");
    targetUrl.pathname = toLocalePath(targetLocale, targetPublicPath);
    return NextResponse.redirect(targetUrl, 308);
  }
  const movedTo = MOVED_PATHS[resolveInternalPath(normalizedPathname)];
  if (movedTo) {
    const segmentCandidate = normalizedPathname.split("/")[1];
    const targetLocale = isLocale(segmentCandidate) ? segmentCandidate : DEFAULT_LOCALE;
    const [targetPath, fragment] = movedTo.split("#");
    const targetUrl = request.nextUrl.clone();
    targetUrl.pathname = toLocalePath(targetLocale, resolveLocalePublicPath(targetLocale, targetPath));
    targetUrl.search = "";
    targetUrl.hash = fragment ?? "";
    return NextResponse.redirect(targetUrl, 301);
  }
  if (GONE_EXACT_PATHS.has(normalizedPathname) || GONE_EXACT_PATHS.has(baseForGone)) {
    return createGoneResponse();
  }
  if (baseForGone.startsWith("/tags/")) {
    const tagSlug = baseForGone.slice("/tags/".length);
    const tagTarget = REDIRECT_TAG_DESTINATIONS[tagSlug];
    if (tagTarget) {
      const segmentCandidate = normalizedPathname.split("/")[1];
      const targetLocale = isLocale(segmentCandidate) ? segmentCandidate : DEFAULT_LOCALE;
      const targetUrl = request.nextUrl.clone();
      const targetPublicPath = resolveLocalePublicPath(targetLocale, tagTarget);
      targetUrl.pathname = toLocalePath(targetLocale, targetPublicPath);
      return NextResponse.redirect(targetUrl, 301);
    }
  }
  if (baseForGone === "/tools/bolt-size-torque") {
    const segmentCandidate = normalizedPathname.split("/")[1];
    const targetLocale = isLocale(segmentCandidate) ? segmentCandidate : DEFAULT_LOCALE;
    const targetUrl = request.nextUrl.clone();
    const targetPublicPath = resolveLocalePublicPath(targetLocale, "/tools/bolt-calculator");
    targetUrl.pathname = toLocalePath(targetLocale, targetPublicPath);
    return NextResponse.redirect(targetUrl, 308);
  }
  if (baseForGone.startsWith("/guides/")) {
    const guideSlug = baseForGone.slice("/guides/".length);
    const blogSlugTarget = REDIRECT_GUIDE_TO_BLOG_SLUGS[guideSlug];
    if (blogSlugTarget) {
      const segmentCandidate = normalizedPathname.split("/")[1];
      const targetLocale = isLocale(segmentCandidate) ? segmentCandidate : DEFAULT_LOCALE;
      const targetUrl = request.nextUrl.clone();
      const targetPublicPath = resolveLocalePublicPath(targetLocale, `/blog/${blogSlugTarget}`);
      targetUrl.pathname = toLocalePath(targetLocale, targetPublicPath);
      return NextResponse.redirect(targetUrl, 308);
    }
  }
  if (baseForGone.startsWith("/blog/")) {
    const blogSlug = baseForGone.slice("/blog/".length);
    if (GONE_BLOG_SLUGS.has(blogSlug)) {
      return createGoneResponse();
    }
    const redirectTargetSlug = REDIRECT_BLOG_SLUGS[blogSlug];
    if (redirectTargetSlug) {
      const segmentCandidate = normalizedPathname.split("/")[1];
      const targetLocale = isLocale(segmentCandidate) ? segmentCandidate : DEFAULT_LOCALE;
      const targetUrl = request.nextUrl.clone();
      const targetPublicPath = resolveLocalePublicPath(targetLocale, `/blog/${redirectTargetSlug}`);
      targetUrl.pathname = toLocalePath(targetLocale, targetPublicPath);
      return NextResponse.redirect(targetUrl, 301);
    }
  }

  const rateLimitRule = resolveApiRateLimitRule(pathname);

  if (rateLimitRule) {
    const clientIp = getClientIp(request);
    const result = consumeFixedWindowRateLimit(`${rateLimitRule.name}:${clientIp}`, rateLimitRule.limit);

    if (!result.allowed) {
      return NextResponse.json(
        { error: "too_many_requests" },
        {
          status: 429,
          headers: {
            "Retry-After": String(result.retryAfterSeconds),
          },
        },
      );
    }
  }

  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const headerLocale = request.headers.get("x-locale");
  if (isLocale(headerLocale)) {
    return NextResponse.next();
  }

  const segment = pathname.split("/")[1];

  if (isLocale(segment)) {
    const basePath = stripLocaleFromPath(pathname);
    const internalPath = resolveInternalPath(basePath);
    const canonicalPublicPath = resolveLocalePublicPath(segment, internalPath);

    if (canonicalPublicPath !== basePath) {
      const canonicalUrl = request.nextUrl.clone();
      canonicalUrl.pathname = toLocalePath(segment, canonicalPublicPath);
      canonicalUrl.search = request.nextUrl.search;
      const redirectStatus =
        canonicalPublicPath.startsWith("/guides/") || canonicalPublicPath.startsWith("/blog/") ? 301 : 308;
      const response = NextResponse.redirect(canonicalUrl, redirectStatus);
      response.cookies.set(LOCALE_COOKIE, segment, { path: "/", maxAge: ONE_YEAR });
      return response;
    }

    const shouldPreserve =
      LOCALE_PRESERVE_PATHS.has(internalPath) ||
      LOCALE_PRESERVE_PREFIXES.some((prefix) => internalPath === prefix || internalPath.startsWith(`${prefix}/`));
    if (shouldPreserve) {
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set("x-locale", segment);
      if (basePath !== internalPath) {
        const rewritten = request.nextUrl.clone();
        rewritten.pathname = toLocalePath(segment, internalPath);
        rewritten.search = request.nextUrl.search;
        const response = NextResponse.rewrite(rewritten, { request: { headers: requestHeaders } });
        response.cookies.set(LOCALE_COOKIE, segment, { path: "/", maxAge: ONE_YEAR });
        return response;
      }
      const response = NextResponse.next({ request: { headers: requestHeaders } });
      response.cookies.set(LOCALE_COOKIE, segment, { path: "/", maxAge: ONE_YEAR });
      return response;
    }
    const rewritten = request.nextUrl.clone();
    rewritten.pathname = internalPath;
    rewritten.search = request.nextUrl.search;
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", segment);
    const response = NextResponse.rewrite(rewritten, { request: { headers: requestHeaders } });
    response.cookies.set(LOCALE_COOKIE, segment, { path: "/", maxAge: ONE_YEAR });
    return response;
  }

  const shouldLocaleRedirect = LOCALE_PREFIXED_PATHS.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  const redirectLocale = shouldLocaleRedirect ? getPreferredLocale(request) : DEFAULT_LOCALE;
  const internalPath = resolveInternalPath(pathname);
  const localizedPath = resolveLocalePublicPath(redirectLocale, internalPath);
  const redirected = request.nextUrl.clone();
  redirected.pathname = toLocalePath(redirectLocale, localizedPath);
  redirected.search = request.nextUrl.search;
  return NextResponse.redirect(redirected, 308);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - ads.txt
     * - robots.txt
     * - llms.txt
     * - sitemap*.xml
     * - .well-known
     */
    "/((?!_next/static|_next/image|favicon.ico|ads\\.txt|robots\\.txt|llms\\.txt|sitemap.*\\.xml|\\.well-known).*)",
  ],
};
