"use client";

import Image from "next/image";
import { HouseWiringImg, ZahidWorkingImg } from "@/assets/images";
import type { ILocaleProps } from "@/interfaces";
import { useReveal } from "@/lib/use-reveal";
import { ABOUT_COPY } from "./about.data";

export default function About({ locale }: ILocaleProps) {
  const ref = useReveal<HTMLElement>();
  const copy = ABOUT_COPY[locale];

  return (
    <section
      ref={ref}
      id="about"
      className="shell section grid items-center gap-14 lg:grid-cols-2"
    >
      <div className="collage" data-from="start">
        <div className="collage-main">
          <Image
            src={ZahidWorkingImg}
            alt={copy.imageAlt}
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover object-right"
          />
        </div>
        <div className="collage-side">
          <Image
            src={HouseWiringImg}
            alt={copy.insetAlt}
            fill
            sizes="(min-width: 1024px) 15vw, 30vw"
            className="object-cover"
          />
        </div>
      </div>
      <div>
        <h2 className="h2" data-split>
          {copy.title}
        </h2>
        <p className="mt-4 text-lg text-muted">{copy.lead}</p>
        <ul className="mt-8 grid gap-5">
          {copy.approach.map((item) => (
            <li key={item.title} className="check" data-from="end">
              <h3 className="font-display text-lg font-bold">{item.title}</h3>
              <p className="text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
