"use client";

import { ContactActions } from "@/components";
import type { ILocaleProps } from "@/interfaces";
import { useReveal } from "@/lib/use-reveal";
import { HOUSE_WIRING_COPY } from "./house-wiring.data";

export default function HouseWiring({ locale }: ILocaleProps) {
  const ref = useReveal<HTMLElement>();
  const copy = HOUSE_WIRING_COPY[locale];

  return (
    <section ref={ref} id="wiring" className="shell section">
      <h2 className="h2 max-w-2xl" data-split>
        {copy.title}
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-muted">{copy.lead}</p>
      {/* Numbered because these happen in this order. */}
      <ol className="steps mt-12">
        {copy.steps.map((step) => (
          <li key={step.title} data-rise>
            <h3 className="font-display text-lg font-bold">{step.title}</h3>
            <p className="mt-1 text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10">
        <ContactActions
          locale={locale}
          label={copy.cta}
          message={copy.message}
        />
      </div>
    </section>
  );
}
