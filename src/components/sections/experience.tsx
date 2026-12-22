"use client";

import { useState, type CSSProperties } from "react";

import { experience, type ExperienceEntry } from "@/content/engineering";
import { useMediaQuery } from "@/hooks/use-media-query";
import Folder from "@/components/ui/folder";

/** Graphite folder on a near-black page, with the same paper as the badge. */
const FOLDER_COLOR = "#3a3a41";
const PAPER_COLOR = "#f7f7f8";

/** Sizes are tuned so the opened pages and the zoomed page stay on screen. */
function useFolderSize() {
  const large = useMediaQuery("(min-width: 1024px)");
  const tablet = useMediaQuery("(min-width: 640px)");
  // Taller screens have room for a bigger folder and a bigger zoomed page.
  const tall = useMediaQuery("(min-height: 820px)");
  return large ? (tall ? 1.9 : 1.6) : tablet ? 1.4 : 1.15;
}

// Every size below is in units of the folder's own scale, so a page keeps its
// proportions whatever size the folder is.
const unit = (px: number) => `calc(${px}px * var(--folder-scale))`;

const ink: CSSProperties = { color: "var(--folder-paper-text)" };
const faint: CSSProperties = { color: "rgba(24, 24, 27, 0.62)" };

/** One internship, typeset as a page. */
function Page({ entry }: { entry: ExperienceEntry }) {
  const [firstWord, ...otherWords] = entry.role.split(" ");

  return (
    <div className="flex h-full flex-col" style={{ padding: unit(9), gap: unit(4) }}>
      <span
        className="font-mono uppercase"
        style={{ ...faint, fontSize: unit(3.7), letterSpacing: "0.14em", lineHeight: 1.2 }}
      >
        {entry.period}
      </span>

      <h4
        className="font-display font-medium"
        style={{ ...ink, fontSize: unit(9), lineHeight: 1.04, letterSpacing: "-0.03em" }}
      >
        <span className="block">{firstWord}</span>
        <em className="block font-serif font-normal">{otherWords.join(" ")}</em>
      </h4>

      <span style={{ ...faint, fontSize: unit(5), fontWeight: 500 }}>{entry.company}</span>

      <ul style={{ marginTop: unit(1) }}>
        {entry.highlights.map((highlight) => (
          <li
            key={highlight}
            style={{
              ...ink,
              fontSize: unit(3.7),
              lineHeight: 1.3,
              paddingBlock: unit(1.7),
              borderTop: `${unit(0.5)} solid rgba(0, 0, 0, 0.14)`,
            }}
          >
            {highlight}
          </li>
        ))}
      </ul>

      <span
        className="mt-auto font-mono"
        style={{ ...faint, fontSize: unit(3.2), lineHeight: 1.35, paddingTop: unit(2) }}
      >
        {entry.tech.join(" · ")}
      </span>
    </div>
  );
}

export function Experience() {
  const [open, setOpen] = useState(false);
  const size = useFolderSize();

  return (
    <section id="experience" className="relative scroll-mt-24 pb-14 lg:pb-16">
      <h2 className="sr-only">Experience</h2>

      <div className="shell flex flex-col items-center">
        {/* Headroom above, so the opened and zoomed pages have room to rise. */}
        <div className="flex w-full justify-center" style={{ paddingTop: `${Math.round(size * 52)}px` }}>
          <Folder
            label="Experience"
            tabPosition="left"
            color={FOLDER_COLOR}
            paperColor={PAPER_COLOR}
            size={size}
            onOpenChange={setOpen}
            items={experience.map((entry) => (
              <Page key={`${entry.company}-${entry.period}`} entry={entry} />
            ))}
          />
        </div>

        <p
          className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-muted-foreground"
          style={{ marginTop: `${Math.round(size * 28)}px` }}
        >
          {open ? "Click a page to read it" : "Click the folder to open it"}
        </p>

        {/* The folder's pages hold the details; this is the at-a-glance list. */}
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {experience.map((entry) => (
            <li
              key={`${entry.company}-${entry.period}-pill`}
              className="rounded-full border border-hairline px-4 py-2 text-sm text-foreground/80"
            >
              {entry.company} <span className="text-muted-foreground">· {entry.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
