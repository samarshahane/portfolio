"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SITE } from "@/data/site";
import { BlurIn } from "@/components/reveal-animations";
import { usePerfProfile } from "@/hooks/use-perf-profile";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { reducedMotion } = usePerfProfile();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const sunY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, 120]
  );
  const sunScale = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [1, 1] : [1, 1.08]
  );

  return (
    <section
      id="home"
      ref={ref}
      className="relative z-10 min-h-[100svh] pt-16 flex flex-col justify-between overflow-hidden"
    >
      {/* Monumental right-offset vermilion sun */}
      <motion.div
        aria-hidden="true"
        style={{ y: sunY, scale: sunScale }}
        className="pointer-events-none absolute right-[-18vw] sm:right-[-6vw] lg:right-[3vw] top-[11vh] sm:top-[14vh] w-[54vw] h-[54vw] sm:w-[46vw] sm:h-[46vw] lg:w-[min(42vw,540px)] lg:h-[min(42vw,540px)] rounded-full bg-accent z-0"
      />

      {/* Main monumental headline area */}
      <div className="page-shell relative z-10 flex-1 flex flex-col justify-end pb-10 pt-24 md:pt-32">
        <div className="mb-4 md:mb-6 inline-flex self-start items-center gap-2.5 bg-bg/90 sm:bg-transparent px-2.5 py-1.5 sm:px-0 sm:py-0 border border-line sm:border-0">
          <span className="inline-block w-2.5 h-2.5 bg-accent shrink-0" />
          <span className="caps text-[10px] sm:text-[11px] text-fg/85">
            Final-Year B.E. AI &amp; Data Science · Class of 2027
          </span>
        </div>

        <BlurIn duration={0.85} delay={0.05}>
          <h1 className="display text-[clamp(44px,11vw,148px)] leading-[0.86] text-fg max-w-[11ch]">
            FRAME.
            <br />
            SHIP.
          </h1>
        </BlurIn>
      </div>

      {/* Bottom 3-column rule strip */}
      <div className="relative z-10 border-t border-line-strong bg-bg/85 backdrop-blur-[2px]">
        <div className="page-shell py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start lg:items-center">
          <div className="lg:col-span-4 space-y-2">
            <p className="caps text-fg">{SITE.name}</p>
            <p className="data text-muted uppercase tracking-[0.06em]">
              {SITE.shortRole}
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] md:text-[16px] leading-[1.6] text-fg/85 max-w-[48ch]">
              {SITE.heroLead}
            </p>
          </div>

          <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-3">
            <Link
              href="#projects"
              className="cursor-can-hover btn btn-sun whitespace-nowrap"
            >
              <span>View Projects</span>
              <ArrowDown className="w-4 h-4 arrow-down" strokeWidth={2.5} />
            </Link>
            <Link
              href="#contact"
              className="cursor-can-hover btn btn-line whitespace-nowrap"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
