"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { gsap, gsapScope } from "@/lib/gsap";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  x?: number;
  /** Animate direct children in sequence instead of the wrapper. */
  stagger?: boolean;
}

/** Fade and slide tied to scroll position, trailing it by about a second. */
export function ScrollReveal({ children, className, y = 60, x = 0, stagger = false }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    return gsapScope(el, () => {
      gsap.fromTo(
        stagger ? el.children : el,
        { y, x, opacity: 0 },
        {
          y: 0,
          x: 0,
          opacity: 1,
          ease: "power3.out",
          stagger: stagger ? 0.1 : 0,
          scrollTrigger: { trigger: el, start: "top 90%", end: "top 60%", scrub: 1 },
        },
      );
    });
  }, [stagger, x, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
