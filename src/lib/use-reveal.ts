import { useRef } from "react";
import {
  gsap,
  MOTION_ALLOWED,
  ScrollTrigger,
  SplitText,
  textDirection,
  useGSAP,
} from "./gsap";

/**
 * Scroll animations for one section. Put the returned ref on the section, then mark elements:
 *   data-split              heading whose words slide in
 *   data-from="start|end"   slides in from that side
 *   data-rise               rises, staggered with its neighbours
 *   data-parallax           drifts inside its frame while scrolling
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useGSAP(() => {
    const section = ref.current;
    if (!section) return;
    const all = (selector: string) =>
      Array.from(section.querySelectorAll<HTMLElement>(selector));
    const mm = gsap.matchMedia();

    mm.add(MOTION_ALLOWED, () => {
      const dir = textDirection();

      all("[data-split]").forEach((heading) => {
        // Words only: splitting into letters would break Arabic joining.
        const { words } = SplitText.create(heading, { type: "words" });
        gsap.from(words, {
          autoAlpha: 0,
          x: 50 * dir,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: heading, start: "top 85%", once: true },
        });
      });

      all("[data-from]").forEach((element) => {
        const side = element.dataset.from === "end" ? 1 : -1;
        gsap.from(element, {
          autoAlpha: 0,
          x: 90 * side * dir,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 85%", once: true },
        });
      });

      const rising = all("[data-rise]");
      if (rising.length) {
        gsap.set(rising, { autoAlpha: 0, y: 70 });
        ScrollTrigger.batch(rising, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.1,
              overwrite: true,
            }),
        });
      }

      all("[data-parallax]").forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: -8, scale: 1.18 },
          {
            yPercent: 8,
            scale: 1.18,
            ease: "none",
            scrollTrigger: { trigger: element.parentElement, scrub: true },
          },
        );
      });
    });
  });

  return ref;
}
