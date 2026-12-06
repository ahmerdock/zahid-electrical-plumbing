import { LogoIcon } from "@/assets/icons";
import { BRAND, CTA_COPY } from "@/constants";
import type { ILocaleProps, Locale } from "@/interfaces";
import { alexandria, archivo } from "@/lib/fonts";
import { localeHref } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import MobileDrawer from "./components/mobile-drawer";
import { HEADER_COPY } from "./header.data";

// Each script keeps its own typeface, whichever language the page is in.
const scriptFont: Record<Locale, string> = {
  en: archivo.className,
  ar: alexandria.className,
};

export default function Header({ locale }: ILocaleProps) {
  const copy = HEADER_COPY[locale];
  const cta = CTA_COPY[locale];
  const other: Locale = locale === "en" ? "ar" : "en";

  return (
    <header className="sticky top-0 z-20 border-b border-navy/10 bg-white">
      <div className="shell flex items-center justify-between gap-2 py-3">
        <a href="#top" className="flex items-center gap-2">
          <LogoIcon />
          {/* Both languages on every page, the current one first. Stacked so it still fits small phones. */}
          <span className="flex flex-col leading-tight">
            <span className="flex items-baseline gap-2 text-lg font-extrabold">
              {[locale, other].map((language) => (
                <span
                  key={language}
                  lang={language}
                  dir={language === "ar" ? "rtl" : "ltr"}
                  className={scriptFont[language]}
                >
                  {BRAND[language].wordmark[0]}
                </span>
              ))}
            </span>
            {[locale, other].map((language) => (
              <span
                key={language}
                lang={language}
                dir={language === "ar" ? "rtl" : "ltr"}
                className={`${scriptFont[language]} text-[0.6875rem] font-bold text-muted ${locale === "ar" ? "text-right" : "text-left"}`}
              >
                {BRAND[language].wordmark[1]}
              </span>
            ))}
          </span>
        </a>

        <nav className="ms-auto hidden lg:flex">
          {copy.links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="nav-link">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={localeHref(other)}
            lang={other}
            hrefLang={other}
            className="nav-link text-sm"
          >
            {copy.otherLanguage}
          </a>
          <a
            className="btn btn-dark hidden sm:inline-flex"
            href={whatsappUrl(cta.greeting)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {cta.whatsapp}
          </a>
          <MobileDrawer locale={locale} />
        </div>
      </div>
    </header>
  );
}
