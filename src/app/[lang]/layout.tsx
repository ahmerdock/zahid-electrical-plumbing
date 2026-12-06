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

/** Production URL for absolute social-image links. Set NEXT_PUBLIC_SITE_URL to override. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const title = `${BRAND[locale].name} | ${BRAND[locale].tagline}`;
  const description = HERO_COPY[locale].lead;
  const image = {
    url: `/og/og-${locale}.png`,
    width: 1200,
    height: 630,
    alt: BRAND[locale].name,
  };
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    openGraph: {
      type: "website",
      siteName: BRAND[locale].name,
      title,
      description,
      locale: locale === "ar" ? "ar_SA" : "en_US",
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
