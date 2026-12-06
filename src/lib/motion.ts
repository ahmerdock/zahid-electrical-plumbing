/*
 * Motion helpers with no animation library attached, so components can check them
 * without pulling GSAP into the first JavaScript bundle.
 */

export const MOTION_ALLOWED = "(prefers-reduced-motion: no-preference)";

export function motionAllowed(): boolean {
  return window.matchMedia(MOTION_ALLOWED).matches;
}

/** 1 on left-to-right pages, -1 on Arabic ones, to mirror horizontal movement. */
export function textDirection(): 1 | -1 {
  return document.documentElement.dir === "rtl" ? -1 : 1;
}
