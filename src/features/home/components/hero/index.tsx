import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { ZahidHeroImg } from "@/assets/images";
import { ContactActions } from "@/components";
import type { ILocaleProps } from "@/interfaces";
import { HERO_COPY } from "./hero.data";

/** Position of a piece in the entrance sequence, read by the CSS animation delay. */
const order = (index: number) => ({ "--i": index }) as CSSProperties;

/** Entrance runs in CSS, so the headline shows on first paint without waiting for JavaScript. */
export default function Hero({ locale }: ILocaleProps) {
  const copy = HERO_COPY[locale];

  return (
    <section id="top" className="shell pt-3">
      <div className="hero">
        <div className="hero-copy">
          <h1 className="h1">
            {copy.title.split(" ").map((word, index) => (
              <Fragment key={index}>
                <span
                  className="inline-block"
                  data-hero="word"
                  style={order(index)}
                >
                  {word}
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <p
            className="mt-6 max-w-lg text-lg text-white/80"
            data-hero="text"
            style={order(0)}
          >
            {copy.lead}
          </p>
          <div className="mt-8" data-hero="text" style={order(1)}>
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
            fetchPriority="high"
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
