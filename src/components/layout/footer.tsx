"use client";

import { ArrowUp } from "lucide-react";
import { useLenis } from "@/lib/lenis";
import { SITE } from "@/data/site";

export function Footer() {
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-10 bg-bg border-t border-line">
      <div className="page-shell min-h-[96px] py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="caps text-[11px] text-fg">
            © 2026 {SITE.name}
          </span>
          <span className="data text-muted">{SITE.location}</span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="cursor-can-hover link-rule caps text-[11px] text-fg inline-flex items-center gap-2 group"
        >
          <span>Back to top</span>
          <ArrowUp
            className="w-3.5 h-3.5 text-accent transition-transform duration-300 group-hover:-translate-y-0.5"
            strokeWidth={2.5}
          />
        </button>
      </div>
    </footer>
  );
}
