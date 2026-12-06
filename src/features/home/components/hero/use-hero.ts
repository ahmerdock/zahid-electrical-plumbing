import { useRef } from "react";
import { gsap, MOTION_ALLOWED, textDirection, useGSAP } from "@/lib/gsap";

/** Entrance on load: headline words, then text and buttons, then the badge. */
export default function useHero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_ALLOWED, () => {
        const dir = textDirection();
        gsap
          .timeline({ defaults: { ease: "power4.out", duration: 0.9 } })
          .fromTo(
            '[data-hero="word"]',
            { autoAlpha: 0, yPercent: 90, rotate: 4 * dir },
            { autoAlpha: 1, yPercent: 0, rotate: 0, stagger: 0.08 },
          )
          .fromTo(
            '[data-hero="text"]',
            { autoAlpha: 0, x: -60 * dir },
            { autoAlpha: 1, x: 0, stagger: 0.12 },
            "-=0.6",
          )
          .fromTo(
            '[data-hero="badge"]',
            { autoAlpha: 0, y: 60 },
            { autoAlpha: 1, y: 0, ease: "back.out(1.6)" },
            "-=0.7",
          );
      });
    },
    { scope: ref },
  );

  return ref;
}
