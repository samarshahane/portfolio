"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SITE } from "@/data/site";
import { MotionToggle } from "@/components/motion-toggle";

const NAV_ITEMS = [
  { label: "ABOUT", href: "#about" },
  { label: "AWARDS", href: "#awards" },
  { label: "PROJECTS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "SKILLS", href: "#skills" },
];

export function Navbar() {
  const pathname = usePathname() ?? "/";
  const isHome = pathname === "/";
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollActiveId, setScrollActiveId] = useState<string>("");
  const activeId = isHome
    ? scrollActiveId
    : pathname.startsWith("/projects")
      ? "projects"
      : "";

  useEffect(() => {
    if (!isHome) return;
    const ids = NAV_ITEMS.map((i) => i.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setScrollActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const resolveHref = (hash: string) => (isHome ? hash : `/${hash}`);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-bg border-b border-line transition-colors">
        <div className="page-shell h-full flex items-center justify-between gap-4">
          <Link
            href={isHome ? "#home" : "/"}
            className="cursor-can-hover inline-flex items-center gap-2.5 caps text-fg whitespace-nowrap"
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-accent shrink-0" />
            <span>{SITE.wordmark}</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const id = item.href.slice(1);
              return (
                <Link
                  key={item.href}
                  href={resolveHref(item.href)}
                  aria-current={activeId === id ? "true" : undefined}
                  className="cursor-can-hover link-rule caps text-[11px] text-fg/85 hover:text-fg transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <MotionToggle />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              title={
                mounted && resolvedTheme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="cursor-can-hover inline-flex items-center justify-center w-10 h-10 border border-line hover:border-line-strong text-fg transition-colors"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="w-4 h-4" strokeWidth={2} />
              ) : (
                <Moon className="w-4 h-4" strokeWidth={2} />
              )}
            </button>
            <Link
              href={resolveHref("#contact")}
              className="cursor-can-hover btn btn-sun min-h-[40px] px-5 text-[11px]"
            >
              CONTACT
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-line-strong text-fg"
          >
            <Menu className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[120] bg-bg text-fg flex flex-col justify-between p-6 modall"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex items-center justify-between h-12 border-b border-line pb-4">
              <span className="inline-flex items-center gap-2.5 caps">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-accent" />
                {SITE.wordmark}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center justify-center w-10 h-10 border border-line-strong text-fg"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>

            <nav className="flex flex-col divide-y divide-line border-b border-line my-auto">
              {[...NAV_ITEMS, { label: "CONTACT", href: "#contact" }].map(
                (item) => (
                  <Link
                    key={item.href}
                    href={resolveHref(item.href)}
                    onClick={() => setMenuOpen(false)}
                    className="py-5 flex items-center justify-between display text-[clamp(26px,8vw,42px)] hover:text-accent transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-6 h-6 text-accent" strokeWidth={2.5} />
                  </Link>
                )
              )}
            </nav>

            <div className="flex items-center justify-between pt-4 border-t border-line">
              <div className="flex items-center gap-2.5">
                <MotionToggle />
                <span className="data text-muted">Motion effects</span>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className="inline-flex items-center gap-2 px-4 h-10 border border-line-strong caps text-[11px]"
              >
                {mounted && resolvedTheme === "dark" ? (
                  <>
                    <Sun className="w-4 h-4" /> Light
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4" /> Dark
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
