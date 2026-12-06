"use client";

import { MailIcon, PhoneIcon, PinIcon, WhatsappIcon } from "@/assets/icons";
import {
  CONTACT_EMAIL,
  CTA_COPY,
  MAP_URL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
} from "@/constants";
import type { ILocaleProps } from "@/interfaces";
import { useReveal } from "@/lib/use-reveal";
import { whatsappUrl } from "@/lib/whatsapp";
import { CONTACT_COPY } from "./contact.data";

export default function Contact({ locale }: ILocaleProps) {
  const ref = useReveal<HTMLElement>();
  const copy = CONTACT_COPY[locale];

  // Numbers and the email address stay left-to-right on Arabic pages.
  const channels = [
    {
      label: copy.whatsapp,
      value: PHONE_DISPLAY,
      href: whatsappUrl(CTA_COPY[locale].greeting),
      Icon: WhatsappIcon,
      external: true,
    },
    {
      label: copy.phone,
      value: PHONE_DISPLAY,
      href: `tel:${PHONE_NUMBER}`,
      Icon: PhoneIcon,
      external: false,
    },
    {
      label: copy.email,
      value: CONTACT_EMAIL,
      href: `mailto:${CONTACT_EMAIL}`,
      Icon: MailIcon,
      external: false,
    },
  ];

  return (
    <section ref={ref} id="contact" className="shell pb-16 md:pb-24">
      <div className="slab">
        <h2 className="h2 text-center" data-split>
          {copy.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-white/75">
          {copy.lead}
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map(({ label, value, href, Icon, external }) => (
            <li key={label} data-rise>
              <a
                className="contact-card"
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <span className="contact-icon">
                  <Icon />
                </span>
                <span className="text-sm text-muted">{label}</span>
                <strong
                  dir="ltr"
                  className={`self-stretch wrap-anywhere ${locale === "ar" ? "text-right" : "text-left"}`}
                >
                  {/* A long address wraps before the @, not in the middle of "gmail.com". */}
                  {value.split("@")[0]}
                  {value.includes("@") ? (
                    <>
                      <wbr />@{value.split("@")[1]}
                    </>
                  ) : null}
                </strong>
              </a>
            </li>
          ))}
          <li data-rise>
            <a
              className="contact-card"
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-icon">
                <PinIcon />
              </span>
              <span className="text-sm text-muted">{copy.address}</span>
              <address className="font-semibold not-italic">
                {copy.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <span className="mt-2 text-sm font-semibold underline decoration-orange decoration-2 underline-offset-4">
                {copy.directions}
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
