"use client";

import Image from "next/image";
import { SITE } from "@/data/site";
import { SunSeal } from "@/components/ui/sun-seal";
import RevealAnimation, { BoxReveal } from "@/components/reveal-animations";

export function About() {
  return (
    <section id="about" className="relative z-10 section-pad">
      <div className="page-shell">
        {/* Section header row */}
        <div className="flex items-end justify-between gap-6 border-b-2 border-line-strong pb-6 mb-14 md:mb-20">
          <div>
            <p className="caps text-accent mb-3">01 · Profile</p>
            <BoxReveal boxColor="var(--accent)">
              <h2 className="display text-[clamp(34px,6.4vw,92px)] text-fg">
                What I Bring
              </h2>
            </BoxReveal>
            <p className="mt-4 text-[clamp(15px,1.4vw,18px)] leading-[1.55] text-muted max-w-[50ch]">
              Bridging Product Management, AI Engineering, ML &amp; Data Science
              with academic-level mathematical clarity.
            </p>
          </div>
          <SunSeal
            label="BIO"
            size="lg"
            variant="rise"
            parallaxOffset={24}
            className="hidden sm:flex h-24 md:h-28"
          />
        </div>

        {/* 12-column editorial layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative prose */}
          <div className="lg:col-span-7 space-y-6">
            {SITE.aboutParagraphs.map((paragraph, i) => (
              <RevealAnimation key={i} delay={i * 0.08}>
                <p className="measure text-[clamp(17px,1.45vw,21px)] leading-[1.6] text-fg/90">
                  {paragraph}
                </p>
              </RevealAnimation>
            ))}

            {/* Highlight callout: Math & Teaching Edge */}
            <RevealAnimation delay={0.24}>
              <div className="mt-10 pt-6 border-t-2 border-accent grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="display text-[clamp(28px,3.2vw,42px)] text-accent tabular-nums">
                    2+ YRS
                  </p>
                  <p className="caps text-[11px] text-fg mt-1">
                    Math &amp; Physics Tutoring
                  </p>
                  <p className="data text-muted mt-1">Nov 2024 – Present</p>
                </div>
                <div>
                  <p className="display text-[clamp(28px,3.2vw,42px)] text-fg tabular-nums">
                    8+
                  </p>
                  <p className="caps text-[11px] text-fg mt-1">
                    AI, ML &amp; Product Builds
                  </p>
                  <p className="data text-muted mt-1">Live demos &amp; prototypes</p>
                </div>
                <div>
                  <p className="display text-[clamp(28px,3.2vw,42px)] text-gold tabular-nums">
                    2×
                  </p>
                  <p className="caps text-[11px] text-fg mt-1">
                    Major Pitch Honors
                  </p>
                  <p className="data text-muted mt-1">Avishkar &amp; Cognition &apos;26</p>
                </div>
              </div>
            </RevealAnimation>
          </div>

          {/* Original untouched portrait (tight chest-up, no hands, no background removal) + Spec Table */}
          <div className="lg:col-span-5 space-y-8">
            <RevealAnimation>
              <figure className="border border-line-strong bg-surface overflow-hidden">
                <div className="relative aspect-[2/1] w-full overflow-hidden">
                  <Image
                    src="/images/samar-portrait.webp"
                    alt="Samar M. Shahane portrait"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <figcaption className="px-4 py-3 border-t border-line flex items-center justify-between gap-2">
                  <span className="caps text-[10px] text-fg">
                    Samar M. Shahane
                  </span>
                  <span className="data text-muted">Mumbai · Class of 2027</span>
                </figcaption>
              </figure>
            </RevealAnimation>

            <RevealAnimation delay={0.12}>
              <dl className="divide-y divide-line border-y border-line">
                {SITE.aboutSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 grid grid-cols-12 gap-3 items-baseline"
                  >
                    <dt className="col-span-4 caps text-[10px] text-muted">
                      {spec.label}
                    </dt>
                    <dd className="col-span-8 text-[14px] leading-[1.45] text-fg font-medium">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
}
