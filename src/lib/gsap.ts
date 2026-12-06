/*
 * GSAP with its plugins. Only ever loaded with a dynamic import() after the page has
 * rendered, so the animation library stays out of the JavaScript the first paint waits for.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);
// Mobile address bars resize the viewport while scrolling; don't recalculate for that.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText };
