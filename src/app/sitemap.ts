import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { absoluteUrl, languageAlternates } from "@/lib/site";

/** One entry per language version of the home page, each listing the others. */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates()).map(([lang, path]) => [
      lang,
      absoluteUrl(path),
    ]),
  );

  return locales.map((locale) => ({
    url: absoluteUrl(`/${locale}`),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
