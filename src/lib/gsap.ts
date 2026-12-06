import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText, useGSAP };

export const MOTION_ALLOWED = "(prefers-reduced-motion: no-preference)";

/** 1 on left-to-right pages, -1 on Arabic ones, to mirror horizontal movement. */
export function textDirection(): 1 | -1 {
  return document.documentElement.dir === "rtl" ? -1 : 1;
}
