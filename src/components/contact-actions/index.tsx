import { CTA_COPY, PHONE_NUMBER } from "@/constants";
import { whatsappUrl } from "@/lib/whatsapp";
import type { IContactActions } from "./contact-actions.interface";

/** WhatsApp button, plus a call button when a phone number is configured. */
export default function ContactActions({
  locale,
  label,
  message,
  children,
}: IContactActions) {
  const cta = CTA_COPY[locale];

  return (
    <div className="flex flex-wrap justify-[inherit] gap-3">
      <a
        className="btn btn-primary"
        href={whatsappUrl(message ?? cta.greeting)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label ?? cta.whatsapp}
      </a>
      {PHONE_NUMBER ? (
        <a className="btn btn-ghost" href={`tel:${PHONE_NUMBER}`}>
          {cta.call}
        </a>
      ) : null}
      {children}
    </div>
  );
}
