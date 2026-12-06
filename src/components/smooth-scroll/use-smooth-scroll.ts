import Lenis from "lenis";
import { gsap, MOTION_ALLOWED, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Lenis, driven by GSAP's ticker so scrolling and scroll animations stay in step. */
export default function useSmoothScroll() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_ALLOWED, () => {
      // `force` lets menu links scroll even while the drawer is still closing.
      const lenis = new Lenis({ anchors: { force: true } });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
  });
}
