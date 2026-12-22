"use client";

import { useEffect } from "react";

import { ScrollTrigger } from "@/lib/gsap";

/**
 * Keeps ScrollTrigger in step with Lenis. Lives on the home page rather than in
 * LenisProvider so the /work pages never load GSAP.
 */
export function MotionSync() {
  useEffect(() => {
    // Child effects run before LenisProvider's, so wait a frame for the instance.
    let detach = () => {};
    const frame = requestAnimationFrame(() => {
      const lenis = window.__lenis;
      if (!lenis) return;
      const update = () => ScrollTrigger.update();
      lenis.on("scroll", update);
      detach = () => lenis.off("scroll", update);
    });

    // Late fonts change text height, which moves every trigger position.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(frame);
      detach();
    };
  }, []);

  return null;
}
