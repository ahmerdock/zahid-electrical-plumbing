import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import type { Locale } from "@/interfaces";
import { isLocale } from "./i18n";

/** Locale of the current request, read from the `[lang]` segment. Server only. */
export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!locale || !isLocale(locale)) notFound();
  return locale;
}
