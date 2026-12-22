"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, RotateCw } from "lucide-react";

import { GithubIcon } from "@/components/icons";
import { projects, statusLabel, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";
import FlipCard from "@/components/ui/flip-card";
import { OpenCursor } from "@/components/ui/open-cursor";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const linkClass =
  "group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm";

/** The back of a card: what the project does, and where it lives. */
function CardBack({ project }: { project: Project }) {
  return (
    <div className="flex h-full flex-col justify-between p-4 sm:p-8">
      <div>
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-white/55">
          {project.category} · {project.year} · {statusLabel[project.status]}
        </p>
        <h4 className="mt-2 text-xl font-medium tracking-tight text-white sm:mt-3 sm:text-4xl">{project.name}</h4>
        <ul className="mt-4 hidden flex-wrap gap-1.5 sm:flex">
          {project.tech.slice(0, 6).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/12 px-2.5 py-1 font-mono text-[0.6875rem] text-white/65"
            >
              {tech}
            </li>
          ))}
        </ul>
        <ul className="mt-3 space-y-1 text-xs leading-relaxed text-white/75 sm:mt-6 sm:space-y-2 sm:text-base">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>

      {/* Links must not start a drag or flip the card. */}
      <div
        className="flex flex-wrap gap-2 sm:gap-2.5"
        onPointerDown={(event) => event.stopPropagation()}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.stopPropagation()}
      >
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer noopener" className={linkClass}>
            Live site
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        )}
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer noopener"
            className={linkClass}
            aria-label={`${project.name} on GitHub`}
          >
            <GithubIcon className="size-4" />
            GitHub
          </a>
        )}
      </div>
    </div>
  );
}

export function SelectedWork() {
  const [hovering, setHovering] = useState(false);

  // The native cursor is hidden only while the "Open" label stands in for it,
  // so a pointer is always visible somewhere.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-open-cursor", hovering);
    return () => document.documentElement.removeAttribute("data-open-cursor");
  }, [hovering]);

  /*
   * mouseenter/leave only fire when the pointer moves, so a card scrolling under
   * a still cursor would keep or miss the label. Test the last known pointer
   * position against every card on each move and scroll instead.
   */
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;

    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const overFrontOfCard = ({ x, y }: { x: number; y: number }) => {
      const hit = [...document.querySelectorAll<HTMLElement>(".project-flip")].find((card) => {
        const rect = card.getBoundingClientRect();
        return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
      });
      if (!hit || hit.getAttribute("aria-pressed") === "true") return false;
      // Links and buttons keep the normal pointer.
      return !document.elementFromPoint(x, y)?.closest("a, button");
    };

    const update = () => {
      frame = 0;
      setHovering(pointer ? overFrontOfCard(pointer) : false);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onMove = (event: MouseEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const onLeaveWindow = () => {
      pointer = null;
      schedule();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    // Flipping a card changes what is under a still pointer.
    window.addEventListener("click", schedule);
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("click", schedule);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
    };
  }, []);

  return (
    <section id="work" className="relative scroll-mt-24 py-12 lg:py-16">
      <h2 className="sr-only">Selected Work</h2>

      <ul className="shell">
        {projects.map((project, index) => {
          const imageOnRight = index % 2 === 1;

          return (
            <li key={project.slug}>
              <div
                className={cn(
                  "grid items-center gap-8 py-10 lg:gap-20 lg:py-14",
                  imageOnRight
                    ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
                    : "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]",
                )}
              >
                <ScrollReveal className={cn(imageOnRight && "lg:order-2")}>
                  <FlipCard
                    className={cn("project-flip", imageOnRight ? "lg:ml-auto" : "")}
                    ariaLabel={`${project.name}: flip for details`}
                    width={640}
                    height={400}
                    radius={20}
                    background="#101011"
                    shadowOpacity={0.35}
                    glareOpacity={0.14}
                    front={
                      <>
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          width={1600}
                          height={1000}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white/80 backdrop-blur-sm"
                        >
                          <RotateCw className="size-3" />
                          Flip
                        </span>
                      </>
                    }
                    back={<CardBack project={project} />}
                  />
                </ScrollReveal>

                <div className={cn(imageOnRight && "lg:text-right")}>
                  <ScrollReveal y={30}>
                    <span className="text-sm font-medium text-muted-foreground">{project.index}</span>
                  </ScrollReveal>
                  <ScrollReveal>
                    <h3
                      aria-label={project.name}
                      className="mt-6 text-[clamp(3rem,6vw,6rem)] font-medium leading-[1.05] tracking-tight text-foreground"
                    >
                      <span aria-hidden="true">
                        <span className="block">{project.titleLines[0]}</span>
                        <em className="block font-serif font-normal">{project.titleLines[1]}</em>
                      </span>
                    </h3>
                  </ScrollReveal>
                  <ScrollReveal y={40}>
                    <p
                      className={cn(
                        "mt-6 max-w-md text-lg leading-relaxed text-muted-foreground",
                        imageOnRight && "lg:ml-auto",
                      )}
                    >
                      {project.summary}
                    </p>
                  </ScrollReveal>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <OpenCursor visible={hovering} />
    </section>
  );
}
