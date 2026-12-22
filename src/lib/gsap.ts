import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/** Runs GSAP setup scoped to an element and returns its cleanup. */
export function gsapScope(scope: Element, setup: () => void) {
  const context = gsap.context(setup, scope);
  return () => context.revert();
}
