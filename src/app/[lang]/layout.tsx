import type { Metadata, Viewport } from "next";
import { SmoothScroll } from "@/components";
import { BRAND } from "@/constants";
import { HERO_COPY } from "@/features/home/components/hero/hero.data";
import { Footer, Header, WhatsappBar } from "@/layout";
import { getLocale } from "@/lib/get-locale";
import { alexandria, archivo, plex } from "@/lib/fonts";
import { locales } from "@/lib/i18n";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: `${BRAND[locale].name} | ${BRAND[locale].tagline}`,
    description: HERO_COPY[locale].lead,
  };
}

export const viewport: Viewport = { themeColor: "#0b1633" };

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${archivo.variable} ${alexandria.variable} ${plex.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col pb-20 md:pb-0">
        <a href="#main" className="skip-link">
          {BRAND[locale].skipLink}
        </a>
        <Header locale={locale} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} />
        <WhatsappBar locale={locale} />
        <SmoothScroll />
      </body>
    </html>
  );
}
