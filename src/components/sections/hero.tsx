"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { ArrowUpRight, Download, Mail } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { site } from "@/content/site";
import { scrollToId } from "@/lib/scroll";
import { useMediaQuery } from "@/hooks/use-media-query";

const ShaderGradient = dynamic(
  () =>
    import("@/components/ui/shader-gradient").then((mod) => mod.ShaderGradient),
  { ssr: false },
);

const Lanyard = dynamic(() => import("@/components/ui/lanyard"), {
  ssr: false,
});

const EASE = [0.22, 1, 0.36, 1] as const;

const secondaryLinks = [
  {
    label: "GitHub",
    href: site.links.github,
    Icon: GithubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    href: site.links.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
  { label: "Email", href: site.links.email, Icon: Mail, external: false },
];

export function Hero() {
  // The text fills the width on small screens, so the badge only loads on large ones.
  const wide = useMediaQuery("(min-width: 1024px)");

  const line = (delay: number) => ({
    initial: { y: "120%", rotateX: -90, z: -200, opacity: 0 },
    animate: { y: 0, rotateX: 0, z: 0, opacity: 1 },
    transition: { duration: 1.6, ease: EASE, delay },
    style: {
      transformOrigin: "center bottom",
      transformStyle: "preserve-3d" as const,
    },
  });

  const fade = (delay: number) => ({
    initial: { y: 24, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <ShaderGradient />
      </div>

      {/* A badge hanging over the ribbons, on the right. Its canvas spans the whole
          hero so a swinging card is never clipped; buttons and links sit above it.
          Large screens only: on
          small ones the text fills the width. */}
      {wide && (
        <div
          className="absolute inset-0 z-[5]"
          aria-label="A name badge on a lanyard. Drag it, or click it to flip it."
          role="img"
        >
          <Lanyard
            frontImage="/lanyard/front.jpg"
            backImage="/lanyard/back.jpg"
            strapImage="/lanyard/strap.svg"
            imageFit="cover"
            cardColor="#f7f7f8"
            orientation="portrait"
            finish="glossy"
            cornerRadius={0.35}
            size={0.52}
            anchor="right"
            strapLength={0.42}
            strapWidth={0.7}
            metal="silver"
          />
        </div>
      )}

      <div className="shell flex flex-1 flex-col justify-center pt-28 pb-20">
        <motion.div {...fade(0.1)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-background/40 px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-foreground/80 backdrop-blur-sm">
            <span
              className="size-1.5 rounded-full bg-foreground"
              aria-hidden="true"
            />
            Technical Intern at Datawise
          </span>
        </motion.div>

        <h1
          className="mt-6 text-[clamp(2.5rem,5.2vw,5rem)] font-medium leading-[1.05] tracking-tight text-foreground"
          style={{ perspective: "1200px" }}
        >
          <span className="sr-only">
            {site.name} — {site.role}
          </span>
          <span aria-hidden="true">
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span className="block" {...line(0.3)}>
                {site.name}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span className="block" {...line(0.5)}>
                Full-Stack
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span className="block" {...line(0.7)}>
                <em className="font-serif">Developer.</em>
              </motion.span>
            </span>
          </span>
        </h1>

        <motion.p
          {...fade(1)}
          className="mt-6 max-w-md text-[clamp(1.0625rem,1.4vw,1.5rem)] leading-relaxed text-foreground/75"
        >
          {site.heroLead}
        </motion.p>

        <motion.div
          {...fade(1.15)}
          className="relative z-20 mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <button
            type="button"
            onClick={() => scrollToId("work")}
            className="group flex items-center justify-center gap-3 rounded-full bg-foreground px-7 py-3.5 text-base font-medium text-background transition-opacity duration-200 hover:opacity-90"
          >
            View Projects
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <a
            href={site.resume}
            download
            className="flex items-center justify-center gap-3 rounded-full border border-hairline bg-background/40 px-7 py-3.5 text-base font-medium text-foreground backdrop-blur-sm transition-colors duration-200 hover:bg-background/70"
          >
            <Download className="size-4" aria-hidden="true" />
            Resume
          </a>
        </motion.div>

        <motion.div
          {...fade(1.3)}
          className="relative z-20 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          {secondaryLinks.map(({ label, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer noopener" : undefined}
              className="inline-flex min-h-11 items-center gap-2 text-sm text-foreground/70 transition-colors hover:text-foreground"
            >
              <Icon className="size-4" aria-hidden="true" />
              <span className="link-underline">{label}</span>
            </a>
          ))}
        </motion.div>
      </div>

      <motion.button
        {...fade(1.5)}
        type="button"
        onClick={() => scrollToId("work")}
        className="absolute z-20 bottom-6 min-h-11 right-[var(--gutter)] hidden items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:text-foreground sm:flex"
      >
        Scroll
        <span className="block h-8 w-px bg-current" aria-hidden="true" />
      </motion.button>
    </section>
  );
}
