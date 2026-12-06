export type Locale = "en" | "ar";

/** The same content in every language; TypeScript flags a missing translation. */
export type Localized<T> = Record<Locale, T>;

/** Props of any section that shows translated text. */
export interface ILocaleProps {
  locale: Locale;
}
