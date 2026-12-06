import {
  BRAND,
  CONTACT_EMAIL,
  MAP_URL,
  PHONE_NUMBER,
  POSTAL_ADDRESS,
  SEO_COPY,
  WHATSAPP_NUMBER,
} from "@/constants";
import type { ILocaleProps, Locale } from "@/interfaces";
import { absoluteUrl } from "@/lib/site";
import { SERVICES_COPY } from "../services/services.data";

const FOUNDER: Record<Locale, string> = { en: "Zahid Iqbal", ar: "زاهد إقبال" };

/** schema.org description of the business, so search engines can show it as a local listing. */
function buildGraph(locale: Locale) {
  const pageUrl = absoluteUrl(`/${locale}`);
  const websiteId = absoluteUrl("/#website");
  const businessId = absoluteUrl("/#business");
  const otherLocale: Locale = locale === "en" ? "ar" : "en";
  const image = absoluteUrl(`/og/og-${locale}.png`);
  const riyadh = { "@type": "City", name: "Riyadh" };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl("/"),
        name: BRAND[locale].name,
        alternateName: BRAND[otherLocale].name,
        inLanguage: ["ar", "en"],
        publisher: { "@id": businessId },
      },
      {
        "@type": ["Electrician", "Plumber"],
        "@id": businessId,
        name: BRAND[locale].name,
        alternateName: [BRAND[otherLocale].name, BRAND[locale].legalName],
        description: SEO_COPY[locale].description,
        url: pageUrl,
        image,
        logo: absoluteUrl("/icon.svg"),
        telephone: PHONE_NUMBER,
        email: CONTACT_EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: POSTAL_ADDRESS.streetAddress,
          addressLocality: POSTAL_ADDRESS.addressLocality,
          addressRegion: POSTAL_ADDRESS.addressRegion,
          postalCode: POSTAL_ADDRESS.postalCode,
          addressCountry: POSTAL_ADDRESS.addressCountry,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: POSTAL_ADDRESS.latitude,
          longitude: POSTAL_ADDRESS.longitude,
        },
        hasMap: MAP_URL,
        areaServed: riyadh,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: PHONE_NUMBER,
          url: `https://wa.me/${WHATSAPP_NUMBER}`,
          availableLanguage: ["Arabic", "English"],
          areaServed: "SA",
        },
        knowsAbout: SERVICES_COPY[locale].groups.flatMap((group) =>
          group.items.map((item) => item.name),
        ),
        founder: { "@type": "Person", name: FOUNDER[locale] },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: SERVICES_COPY[locale].title,
          itemListElement: SERVICES_COPY[locale].groups.map((group) => ({
            "@type": "OfferCatalog",
            name: group.title,
            itemListElement: group.items.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: item.name,
                description: item.detail,
                areaServed: riyadh,
              },
            })),
          })),
        },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: SEO_COPY[locale].title,
        description: SEO_COPY[locale].description,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        about: { "@id": businessId },
        primaryImageOfPage: { "@type": "ImageObject", url: image },
      },
    ],
  };
}

export default function StructuredData({ locale }: ILocaleProps) {
  // Escape "<" so no text in the data can close the script tag early.
  const json = JSON.stringify(buildGraph(locale)).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
