import type { Locale } from "@/interfaces";

export const locales: readonly Locale[] = ["en", "ar"];

export const defaultLocale: Locale = "ar";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localeHref(locale: Locale): string {
  return `/${locale}`;
}
