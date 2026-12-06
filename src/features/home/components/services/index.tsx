"use client";

import { ContactActions } from "@/components";
import type { ILocaleProps } from "@/interfaces";
import { useReveal } from "@/lib/use-reveal";
import { whatsappUrl } from "@/lib/whatsapp";
import ServiceCard from "./components/service-card";
import { SERVICE_PHOTOS, SERVICES_COPY } from "./services.data";

export default function Services({ locale }: ILocaleProps) {
  const ref = useReveal<HTMLElement>();
  const copy = SERVICES_COPY[locale];

  return (
    <section ref={ref} id="services" className="shell">
      <div className="slab">
        <h2 className="h2 text-center" data-split>
          {copy.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-white/75">
          {copy.lead}
        </p>
        {copy.groups.map((group, groupIndex) => (
          <div key={group.title} className="mt-10">
            <h3 className="mb-4 font-display text-2xl font-extrabold">
              {group.title}
            </h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {group.items.map((service, index) => (
                <ServiceCard
                  key={service.name}
                  service={service}
                  photo={SERVICE_PHOTOS[groupIndex][index]}
                  href={whatsappUrl(`${copy.askMessage} ${service.name}`)}
                  askLabel={copy.ask}
                />
              ))}
            </ul>
          </div>
        ))}
        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="font-display text-xl font-bold">{copy.unlisted}</p>
          <ContactActions locale={locale} />
        </div>
      </div>
    </section>
  );
}
