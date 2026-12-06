import { useEffect } from "react";
import { motionAllowed } from "@/lib/motion";

/**
 * Lenis, driven by GSAP's ticker so scrolling and scroll animations stay in step.
 * Both libraries load on demand after the page renders.
 */
export default function useSmoothScroll() {
  useEffect(() => {
    if (!motionAllowed()) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    Promise.all([import("lenis"), import("@/lib/gsap")]).then(
      ([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (cancelled) return;
        // `force` lets menu links scroll even while the drawer is still closing.
        const lenis = new Lenis({ anchors: { force: true } });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        cleanup = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);
}
