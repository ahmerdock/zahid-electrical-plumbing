import {
  BRAND,
  CONTACT_EMAIL,
  MAP_URL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
  POSTAL_ADDRESS,
  SEO_COPY,
  WHATSAPP_NUMBER,
} from "@/constants";
import { HERO_COPY } from "@/features/home/components/hero/hero.data";
import { SERVICES_COPY } from "@/features/home/components/services/services.data";
import { absoluteUrl } from "@/lib/site";

/**
 * /llms.txt: a plain summary of the business for AI assistants and answer engines
 * (https://llmstxt.org). Built from the same data as the page, so it never drifts.
 */
function buildLlmsTxt(): string {
  const en = BRAND.en;
  const services = SERVICES_COPY.en.groups
    .map(
      (group) =>
        `### ${group.title}\n\n` +
        group.items
          .map((item) => `- **${item.name}**: ${item.detail}`)
          .join("\n"),
    )
    .join("\n\n");

  return `# ${en.name}

> ${SEO_COPY.en.description}

${HERO_COPY.en.lead} The business is also known as ${en.legalName}, and in Arabic as ${BRAND.ar.name}.

## Key facts

- Trade: electrician and plumber
- Serves: homes and shops in ${POSTAL_ADDRESS.addressLocality}, Saudi Arabia
- Experience: more than 20 years
- Languages on the site: Arabic and English
- Phone: ${PHONE_DISPLAY} (${PHONE_NUMBER})
- WhatsApp: https://wa.me/${WHATSAPP_NUMBER}
- Email: ${CONTACT_EMAIL}
- Address: ${POSTAL_ADDRESS.shortAddress}, ${POSTAL_ADDRESS.streetAddress}, ${POSTAL_ADDRESS.addressLocality} ${POSTAL_ADDRESS.postalCode}, Saudi Arabia
- Map: ${MAP_URL}

## Services

${services}

## Pages

- [English](${absoluteUrl("/en")}): services, house wiring process, repair advice and contact details
- [العربية](${absoluteUrl("/ar")}): the same page in Arabic
`;
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
