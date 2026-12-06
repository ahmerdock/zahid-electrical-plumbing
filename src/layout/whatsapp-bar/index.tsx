import { CTA_COPY } from "@/constants";
import type { ILocaleProps } from "@/interfaces";
import { whatsappUrl } from "@/lib/whatsapp";

/** WhatsApp button fixed to the bottom of the screen on phones. */
export default function WhatsappBar({ locale }: ILocaleProps) {
  const cta = CTA_COPY[locale];

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-navy/10 bg-white p-3 md:hidden">
      <a
        className="btn btn-primary w-full"
        href={whatsappUrl(cta.greeting)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {cta.whatsapp}
      </a>
    </div>
  );
}
