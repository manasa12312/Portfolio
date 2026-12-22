"use client";

import { useEffect, useRef } from "react";

import { site } from "@/content/site";
import { gsap, gsapScope } from "@/lib/gsap";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const HOVER_DEFAULTS = { duration: 0.6, ease: "expo.out" };
const ROW_TEXT = "shell py-8 text-[clamp(1.5rem,4vw,4rem)] font-light leading-tight tracking-tight md:py-10";

function canAnimateHover() {
  return window.matchMedia("(hover: hover)").matches;
}

function FocusRow({ title }: { title: string }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);

  /*
   * mouseenter/leave only fire when the pointer moves, so rows scrolling past a
   * still cursor would never animate. Test the last known pointer position
   * against the row on every scroll as well.
   */
  useEffect(() => {
    const row = rowRef.current;
    if (!row || !canAnimateHover()) return;

    let pointer: { x: number; y: number } | null = null;
    let inside = false;
    let frame = 0;

    const enter = (fromTop: boolean) => {
      gsap.killTweensOf([fillRef.current, innerRef.current, lettersRef.current]);
      gsap
        .timeline({ defaults: HOVER_DEFAULTS })
        .set(fillRef.current, { y: fromTop ? "-101%" : "101%" }, 0)
        .set(innerRef.current, { y: fromTop ? "101%" : "-101%" }, 0)
        .to([fillRef.current, innerRef.current], { y: "0%" }, 0)
        .fromTo(lettersRef.current, { y: 0 }, { y: -24, duration: 0.15, ease: "sine.out", stagger: 0.01 }, 0)
        .to(lettersRef.current, { y: 0, duration: 0.2, ease: "sine.inOut", stagger: 0.01 }, 0.15);
    };

    const leave = (toTop: boolean) => {
      gsap.killTweensOf([fillRef.current, innerRef.current, lettersRef.current]);
      gsap.set(lettersRef.current, { y: 0 });
      gsap
        .timeline({ defaults: HOVER_DEFAULTS })
        .to(fillRef.current, { y: toTop ? "-101%" : "101%" }, 0)
        .to(innerRef.current, { y: toTop ? "101%" : "-101%" }, 0);
    };

    const update = () => {
      frame = 0;
      const rect = row.getBoundingClientRect();
      const now =
        pointer !== null &&
        pointer.x >= rect.left &&
        pointer.x <= rect.right &&
        pointer.y >= rect.top &&
        pointer.y < rect.bottom;
      if (now === inside) return;
      inside = now;

      if (now && pointer) enter(pointer.y - rect.top < rect.height / 2);
      else leave(pointer !== null && pointer.y < rect.top);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onMove = (event: globalThis.MouseEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const onLeaveWindow = () => {
      pointer = null;
      schedule();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", schedule);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
    };
  }, []);

  return (
    <div ref={rowRef} className="relative overflow-hidden border-t border-hairline">
      <p className={`${ROW_TEXT} text-foreground`}>{title}</p>

      <div
        ref={fillRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-y-[101%] overflow-hidden bg-foreground"
      >
        <div ref={innerRef} className="translate-y-[-101%]">
          <p className={`${ROW_TEXT} text-background`}>
            {title.split("").map((letter, i) => (
              <span
                key={i}
                ref={(el) => {
                  if (el) lettersRef.current[i] = el;
                }}
                className="inline-block"
                style={{ whiteSpace: letter === " " ? "pre" : undefined }}
              >
                {letter}
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Statement() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;

    return gsapScope(section, () => {
      gsap.fromTo(
        section.querySelectorAll(".statement-char"),
        { transformOrigin: "50% 100%", scaleY: 0 },
        {
          scaleY: 1,
          ease: "power3.in",
          stagger: 0.05,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=150%",
            scrub: true,
            pin,
            anticipatePin: 1,
          },
        },
      );
    });
  }, []);

  return (
    <section ref={sectionRef} id="focus" className="relative">
      <div ref={pinRef} className="flex min-h-svh items-center justify-center">
        <h2
          aria-label={site.statement}
          className="shell text-center text-[clamp(2.25rem,6vw,6.5rem)] font-medium leading-[1.1] tracking-tight text-foreground"
        >
          <span aria-hidden="true">
            {site.statement.split(" ").map((word, w) => (
              <span key={w} className="inline-block whitespace-nowrap">
                {word.split("").map((char, c) => (
                  <span key={c} className="statement-char inline-block">
                    {char}
                  </span>
                ))}
                <span className="inline-block">&nbsp;</span>
              </span>
            ))}
          </span>
        </h2>
      </div>

      <div className="pb-24">
        {site.focus.map((title) => (
          <ScrollReveal key={title} y={0} x={-60}>
            <FocusRow title={title} />
          </ScrollReveal>
        ))}
        <div className="border-t border-hairline" />
      </div>
    </section>
  );
}
