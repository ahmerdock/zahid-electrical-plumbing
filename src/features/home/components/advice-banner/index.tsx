"use client";

import Image from "next/image";
import { BulbsImg } from "@/assets/images";
import { ContactActions } from "@/components";
import type { ILocaleProps } from "@/interfaces";
import { useReveal } from "@/lib/use-reveal";
import { ADVICE_BANNER_COPY } from "./advice-banner.data";

export default function AdviceBanner({ locale }: ILocaleProps) {
  const ref = useReveal<HTMLElement>();
  const copy = ADVICE_BANNER_COPY[locale];

  return (
    <section ref={ref} className="shell">
      <div className="banner">
        <Image
          src={BulbsImg}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          data-parallax
        />
        <div className="banner-box" data-from="start">
          <h2 className="h2">{copy.title}</h2>
          <p className="mb-6 mt-3 text-muted">{copy.body}</p>
          <ContactActions locale={locale} />
        </div>
      </div>
    </section>
  );
}
