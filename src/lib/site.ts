import type { Locale } from "@/interfaces";
import { defaultLocale, locales } from "./i18n";

/**
 * Public origin of the site, for canonical links, the sitemap and social images.
 * Set NEXT_PUBLIC_SITE_URL for a custom domain; on Vercel the production domain is used.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/** Absolute URL of a path on this site. */
export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Path of every language version of a page, plus `x-default` for search engines. */
export function languageAlternates(path = ""): Record<string, string> {
  const entries: [string, string][] = locales.map((locale: Locale) => [
    locale,
    `/${locale}${path}`,
  ]);
  entries.push(["x-default", `/${defaultLocale}${path}`]);
  return Object.fromEntries(entries);
}
