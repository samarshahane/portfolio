"use client";

import { useCallback, useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { SKILLS } from "@/data/skills";
import { SunSeal } from "@/components/ui/sun-seal";
import RevealAnimation, { BoxReveal } from "@/components/reveal-animations";

export function Skills() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const current = activeIdx !== null ? SKILLS[activeIdx] : null;

  const goPrev = useCallback(() => {
    setActiveIdx((i) =>
      i === null ? null : (i - 1 + SKILLS.length) % SKILLS.length
    );
  }, []);

  const goNext = useCallback(() => {
    setActiveIdx((i) => (i === null ? null : (i + 1) % SKILLS.length));
  }, []);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, goPrev, goNext]);

  return (
    <section id="skills" className="relative z-10 section-pad border-t border-line">
      <div className="page-shell">
        <div className="flex items-end justify-between gap-6 border-b-2 border-line-strong pb-6 mb-10 md:mb-14">
          <div>
            <p className="caps text-accent mb-3">05 · Capabilities</p>
            <BoxReveal boxColor="var(--accent)">
              <h2 className="display text-[clamp(34px,6.4vw,92px)] text-fg">
                Skills
              </h2>
            </BoxReveal>
            <p className="mt-4 text-[clamp(15px,1.4vw,18px)] leading-[1.55] text-muted max-w-[54ch]">
              Four core disciplines centered on AI Product Engineering, Product
              Management, Machine Learning, and Data Science. Click any row for
              details.
            </p>
          </div>
          <SunSeal
            label="SYS"
            size="lg"
            variant="rise"
            parallaxOffset={24}
            className="hidden sm:flex h-24 md:h-28"
          />
        </div>

        {/* 4 full-width interactive rows */}
        <div className="divide-y divide-line border-b border-line">
          {SKILLS.map((skill, idx) => (
            <RevealAnimation key={skill.index} delay={idx * 0.05}>
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="cursor-can-hover w-full text-left py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center group transition-colors hover:bg-surface/60 px-2 md:px-4"
              >
                <div className="lg:col-span-5 flex items-center gap-5">
                  <span className="w-14 h-14 rounded-full bg-accent text-on-accent flex items-center justify-center font-display font-extrabold text-[13px] tracking-tight shrink-0 tabular-nums">
                    {skill.index}
                  </span>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-gold">
                      {skill.tag}
                    </span>
                    <h3 className="display-tight text-[clamp(22px,2.5vw,32px)] text-fg group-hover:text-accent transition-colors">
                      {skill.title}
                    </h3>
                  </div>
                </div>

                <p className="lg:col-span-5 text-[15px] leading-[1.55] text-muted">
                  {skill.summary}
                </p>

                <div className="lg:col-span-2 flex items-center lg:justify-end gap-3">
                  <span className="caps text-[10px] text-fg">See Details</span>
                  <span className="w-10 h-10 border border-line-strong inline-flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-on-accent transition-colors">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                </div>
              </button>
            </RevealAnimation>
          ))}
        </div>
      </div>

      {/* Discipline detail modal (01 / 04) */}
      <Dialog.Root
        open={activeIdx !== null}
        onOpenChange={(open) => !open && setActiveIdx(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[130] bg-black/65 backdrop-blur-[2px]" />
          <Dialog.Content
            className="fixed left-1/2 top-1/2 z-[140] -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-4xl max-h-[88vh] overflow-y-auto bg-bg text-fg border-2 border-line-strong modall focus:outline-none"
            data-no-custom-cursor="true"
          >
            {current && (
              <>
                <div className="flex items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-line">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                    <span className="font-mono text-[12px] uppercase tracking-widest text-muted tabular-nums">
                      {current.index} / 0{SKILLS.length}
                    </span>
                  </div>
                  <Dialog.Close
                    aria-label="Close skill details"
                    className="inline-flex items-center justify-center w-9 h-9 border border-line-strong hover:bg-fg hover:text-bg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </Dialog.Close>
                </div>

                <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-7 space-y-5">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
                        Discipline · {current.tag}
                      </span>
                      <Dialog.Title className="display-tight text-[clamp(26px,3.2vw,40px)] mt-1">
                        {current.title}
                      </Dialog.Title>
                    </div>
                    <Dialog.Description className="text-[15px] leading-[1.65] text-fg/85">
                      {current.summary}
                    </Dialog.Description>
                    <div className="pt-3 border-t border-line">
                      <p className="caps text-[10px] text-muted mb-3">
                        In Practice
                      </p>
                      <ul className="space-y-2.5">
                        {current.inPractice.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-[14.5px] leading-[1.55] text-fg/90"
                          >
                            <span className="mt-2 w-1.5 h-1.5 bg-accent shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="md:col-span-5 md:border-l border-line md:pl-8">
                    <p className="caps text-[10px] text-muted mb-4">
                      Tools &amp; Methods
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-y-2.5">
                      {current.tools.map((tool) => (
                        <div
                          key={tool}
                          className="pb-2 border-b border-line font-mono text-[12px] text-fg"
                        >
                          {tool}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Split Previous / Next footer */}
                <div className="grid grid-cols-2 border-t-2 border-line-strong">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="py-4 px-6 flex items-center justify-start gap-2.5 caps text-[11px] hover:bg-surface transition-colors border-r border-line"
                  >
                    <ArrowLeft className="w-4 h-4 text-accent" strokeWidth={2.5} />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="py-4 px-6 flex items-center justify-end gap-2.5 caps text-[11px] hover:bg-surface transition-colors"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4 text-accent" strokeWidth={2.5} />
                  </button>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
