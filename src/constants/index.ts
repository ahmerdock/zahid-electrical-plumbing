import type { Localized } from "@/interfaces";

// Contact details: the one place to change a number or address.
/** WhatsApp number, digits only with country code. */
export const WHATSAPP_NUMBER = "966558561803";
export const PHONE_NUMBER = "+966558561803";
/** The number as written locally, for display. */
export const PHONE_DISPLAY = "055 856 1803";
export const CONTACT_EMAIL = "mianzahid6562@gmail.com";

export const BRAND: Localized<{
  name: string;
  wordmark: [string, string];
  legalName: string;
  tagline: string;
  skipLink: string;
}> = {
  en: {
    name: "Zahid Electrical & Plumbing",
    /** The name split over the two lines of the logo. */
    wordmark: ["Zahid", "Electrical & Plumbing"],
    legalName: "Zahid Iqbal Electrical & Plumbing Services",
    tagline: "Electrical and plumbing work for homes and shops in Saudi Arabia",
    skipLink: "Skip to content",
  },
  ar: {
    name: "زاهد للكهرباء والسباكة",
    /** The name split over the two lines of the logo. */
    wordmark: ["زاهد", "للكهرباء والسباكة"],
    legalName: "زاهد إقبال لخدمات الكهرباء والسباكة",
    tagline:
      "أعمال الكهرباء والسباكة للمنازل والمحلات في المملكة العربية السعودية",
    skipLink: "انتقل إلى المحتوى",
  },
};

/** Search-result title and description, kept to the lengths search engines show. */
export const SEO_COPY: Localized<{ title: string; description: string }> = {
  en: {
    title: "Electrician & Plumber in Riyadh | Zahid Electrical & Plumbing",
    description:
      "Zahid Iqbal brings 20+ years of house wiring, electrical repair and plumbing to homes and shops in Riyadh. Message on WhatsApp or call 055 856 1803.",
  },
  ar: {
    title: "كهربائي وسباك في الرياض | زاهد للكهرباء والسباكة",
    description:
      "خبرة تزيد على 20 عاماً في تمديدات المنازل وإصلاح أعطال الكهرباء والسباكة للمنازل والمحلات في الرياض. راسلنا على واتساب أو اتصل على 055 856 1803.",
  },
};

/** Postal address in structured form, for search engines and maps. */
export const POSTAL_ADDRESS = {
  shortAddress: "RURD3003",
  streetAddress: "3003, Al Rimal",
  addressLocality: "Riyadh",
  addressRegion: "Riyadh Province",
  postalCode: "13263",
  addressCountry: "SA",
  latitude: 24.84794,
  longitude: 46.81229,
} as const;

/** Labels for the WhatsApp and call buttons used across the page. */
export const CTA_COPY: Localized<{
  whatsapp: string;
  call: string;
  greeting: string;
}> = {
  en: {
    whatsapp: "Message on WhatsApp",
    call: "Call now",
    greeting:
      "Hello Zahid Electrical & Plumbing, I need help with electrical or plumbing work.",
  },
  ar: {
    whatsapp: "راسلنا على واتساب",
    call: "اتصل الآن",
    greeting: "السلام عليكم، أحتاج إلى مساعدة في أعمال الكهرباء أو السباكة.",
  },
};

/** Pin for the address, used for the map link. */
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=24.84794,46.81229";
