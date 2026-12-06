"use client";

import Image from "next/image";
import { Fragment } from "react";
import { ZahidHeroImg } from "@/assets/images";
import { ContactActions } from "@/components";
import type { ILocaleProps } from "@/interfaces";
import { HERO_COPY } from "./hero.data";
import useHero from "./use-hero";

export default function Hero({ locale }: ILocaleProps) {
  const ref = useHero();
  const copy = HERO_COPY[locale];

  return (
    <section ref={ref} id="top" className="shell pt-3">
      <div className="hero">
        <div className="hero-copy">
          <h1 className="h1">
            {copy.title.split(" ").map((word, index) => (
              <Fragment key={index}>
                <span className="inline-block" data-hero="word">
                  {word}
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/80" data-hero="text">
            {copy.lead}
          </p>
          <div className="mt-8" data-hero="text">
            <ContactActions locale={locale}>
              <a className="btn btn-ghost" href="#services">
                {copy.seeServices}
              </a>
            </ContactActions>
          </div>
        </div>
        <div className="hero-photo">
          <Image
            src={ZahidHeroImg}
            alt={copy.imageAlt}
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[40%_top]"
          />
          <p className="badge" data-hero="badge">
            <strong>{copy.years}</strong>
            <span>{copy.yearsLabel}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
