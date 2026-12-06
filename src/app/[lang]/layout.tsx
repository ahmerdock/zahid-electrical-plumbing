import type { Metadata, Viewport } from "next";
import { SmoothScroll } from "@/components";
import { BRAND, SEO_COPY } from "@/constants";
import { HERO_COPY } from "@/features/home/components/hero/hero.data";
import { Footer, Header, WhatsappBar } from "@/layout";
import { getLocale } from "@/lib/get-locale";
import { alexandria, archivo, plex } from "@/lib/fonts";
import { locales } from "@/lib/i18n";
import { SITE_URL, languageAlternates } from "@/lib/site";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const OG_LOCALE = { en: "en_US", ar: "ar_SA" } as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { title, description } = SEO_COPY[locale];
  const image = {
    url: `/og/og-${locale}.png`,
    width: 1200,
    height: 630,
    alt: `${BRAND[locale].name}: ${HERO_COPY[locale].title}`,
  };
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: BRAND[locale].name,
    authors: [{ name: BRAND[locale].legalName }],
    alternates: {
      canonical: `/${locale}`,
      languages: languageAlternates(),
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      url: `/${locale}`,
      siteName: BRAND[locale].name,
      title,
      description,
      locale: OG_LOCALE[locale],
      alternateLocale: locales
        .filter((other) => other !== locale)
        .map((other) => OG_LOCALE[other]),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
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
