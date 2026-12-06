"use client";

import { Accordion } from "@/components";
import type { ILocaleProps } from "@/interfaces";
import { useReveal } from "@/lib/use-reveal";
import FaultPanel from "./components/fault-panel";
import { REPAIR_COPY } from "./repair.data";

export default function Repair({ locale }: ILocaleProps) {
  const ref = useReveal<HTMLElement>();
  const copy = REPAIR_COPY[locale];

  return (
    <section
      ref={ref}
      id="repair"
      className="shell section grid items-start gap-12 lg:grid-cols-2"
    >
      <div>
        <h2 className="h2" data-split>
          {copy.title}
        </h2>
        <p className="mt-4 text-lg text-muted">{copy.lead}</p>
        <div className="safety mt-8">
          <h3 className="font-display text-xl font-bold">{copy.safetyTitle}</h3>
          <ul className="mt-3 grid list-disc gap-2 ps-5">
            {copy.safety.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <h3 className="mt-10 font-display text-xl font-bold">
          {copy.signsTitle}
        </h3>
        <div className="mt-4">
          <Accordion items={copy.signs} />
        </div>
      </div>
      <div className="lg:sticky lg:top-28" data-rise>
        <FaultPanel locale={locale} />
      </div>
    </section>
  );
}
