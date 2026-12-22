"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, FileText } from "lucide-react";

import { GithubIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import { nav, site } from "@/content/site";
import { idFromHref, scrollToId } from "@/lib/scroll";

const EASE = [0.22, 1, 0.36, 1] as const;

const MotionLink = motion.create(Link);

export function SiteNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [section, setSection] = useState("top");
  const [atEnd, setAtEnd] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const active = atEnd ? "contact" : section;

  /* Track which section owns the viewport. */
  useEffect(() => {
    if (!isHome) return;

    // The sticky footer is always partly on screen, so it only counts as
    // "contact" once the page is scrolled to the end.
    const targets = nav
      .filter((item) => item.id !== "contact")
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setSection(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((target) => observer.observe(target));

    const onScroll = () =>
      setAtEnd(window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  /* Escape or a click outside closes the menu. */
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const handleAnchor = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      setOpen(false);
      const id = idFromHref(href);
      if (!id || !isHome) return;

      event.preventDefault();
      scrollToId(id);
      window.history.replaceState(null, "", id === "top" ? "/" : `#${id}`);
    },
    [isHome],
  );

  const currentLabel = isHome ? (nav.find((item) => item.id === active)?.label ?? "Home") : "Work";

  const enter = { opacity: 0, y: -20 };

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 top-0 z-50 px-4 py-5 transition-opacity duration-300 sm:px-[var(--gutter)] sm:py-8">
      <div className="mx-auto flex max-w-[var(--shell)] items-start justify-between gap-4">
        <MotionLink
          href="/"
          onClick={(event: React.MouseEvent<HTMLAnchorElement>) => handleAnchor(event, "/#top")}
          aria-label={`${site.name} — home`}
          className="pointer-events-auto flex h-12 shrink-0 items-center rounded-xl bg-neutral-900/70 px-4 font-medium tracking-tight text-white shadow-lg backdrop-blur-lg sm:h-14 sm:rounded-2xl sm:px-5 sm:text-lg"
          initial={enter}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {site.shortName}
        </MotionLink>

        <motion.div
          ref={panelRef}
          className="pointer-events-auto w-44 overflow-hidden rounded-xl bg-neutral-900/70 text-white shadow-lg backdrop-blur-lg sm:w-60 sm:rounded-2xl"
          initial={enter}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
        >
          <div className="flex h-12 items-center justify-between pr-1.5 pl-4 sm:h-14 sm:pl-5">
            <span className="flex items-center gap-2 text-sm font-medium">
              <span className="size-1.5 rounded-full bg-white" aria-hidden="true" />
              {currentLabel}
            </span>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-lg bg-white/10 transition-colors hover:bg-white/20 sm:size-11 sm:rounded-xl"
            >
              {/* Two bars that turn into an × when the menu is open. */}
              <span
                className="relative block size-5 transition-transform duration-300"
                style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
                aria-hidden="true"
              >
                <span className="absolute top-1/2 left-1/2 h-[1.5px] w-4 -translate-x-1/2 -translate-y-1/2 bg-current" />
                <span className="absolute top-1/2 left-1/2 h-4 w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-current" />
              </span>
            </button>
          </div>

          <AnimatePresence initial={false}>
            {open && (
              <motion.nav
                id="site-menu"
                aria-label="Main"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <ul className="border-t border-white/10 p-2">
                  {nav.map((item) => {
                    const isActive = isHome && active === item.id;
                    return (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          onClick={(event) => handleAnchor(event, item.href)}
                          aria-current={isActive ? "true" : undefined}
                          className={cn(
                            "block rounded-lg px-3 py-2.5 text-base transition-colors hover:bg-white/10",
                            isActive ? "text-white" : "text-white/65",
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex flex-col gap-1 border-t border-white/10 p-2">
                  <a
                    href={site.links.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm text-white/65 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <GithubIcon className="size-4" />
                    GitHub
                  </a>
                  <a
                    href={site.resume}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm text-white/65 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    Resume
                    <ArrowUpRight className="ml-auto size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </header>
  );
}
