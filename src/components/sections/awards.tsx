"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Trophy } from "lucide-react";
import { AWARDS } from "@/data/awards";
import { SunSeal } from "@/components/ui/sun-seal";
import RevealAnimation, { BoxReveal } from "@/components/reveal-animations";

export function Awards() {
  const [featured, ...secondary] = AWARDS;

  return (
    <section
      id="awards"
      className="relative z-10 section-pad border-t border-line bg-surface/50"
    >
      <div className="page-shell">
        <div className="flex items-end justify-between gap-6 border-b-2 border-line-strong pb-6 mb-14 md:mb-20">
          <div>
            <p className="caps text-accent mb-3">02 · Recognition</p>
            <BoxReveal boxColor="var(--accent)">
              <h2 className="display text-[clamp(34px,6.4vw,92px)] text-fg">
                Awards &amp; Wins
              </h2>
            </BoxReveal>
            <p className="mt-4 text-[clamp(15px,1.4vw,18px)] leading-[1.55] text-muted max-w-[52ch]">
              Tested on podiums, in front of interdisciplinary judges, and in
              real institutional rollouts.
            </p>
          </div>
          <SunSeal
            label="WIN"
            size="lg"
            variant="rise"
            parallaxOffset={24}
            className="hidden sm:flex h-24 md:h-28"
          />
        </div>

        {/* Featured Award — Avishkar Research Convention with Photo 4 */}
        <RevealAnimation>
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-14 md:pb-16 border-b border-line">
            <div className="lg:col-span-7 relative">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-line-strong bg-ink group">
                {featured.image && (
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt ?? featured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <SunSeal
                label={featured.index}
                size="md"
                parallaxOffset={20}
                className="hidden sm:flex absolute -top-6 -right-6 z-10"
              />
              {featured.imageCaption && (
                <p className="data text-muted mt-3">{featured.imageCaption}</p>
              )}
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 caps text-[10px] text-accent">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  University Finalist
                </span>
                <span className="text-line">/</span>
                <span className="data font-semibold text-gold">
                  {featured.date}
                </span>
              </div>

              <div>
                <h3 className="display-tight text-[clamp(26px,3.2vw,44px)] text-fg">
                  {featured.title}
                </h3>
                <p className="mt-2 font-medium text-[15px] text-accent">
                  {featured.subtitle} · {featured.organization}
                </p>
              </div>

              <p className="text-[15px] leading-[1.65] text-fg/85">
                {featured.description}
              </p>

              {featured.stats && (
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4 pt-5 border-t border-line">
                  {featured.stats.map((stat) => (
                    <div key={stat.label} className="border-l-2 border-accent pl-3">
                      <p className="display text-[24px] tabular-nums text-fg">
                        {stat.value}
                      </p>
                      <p className="caps text-[10px] text-muted mt-0.5">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {featured.linkHref && (
                <div className="pt-2">
                  <Link
                    href={featured.linkHref}
                    className="cursor-can-hover btn btn-sun"
                  >
                    <span>{featured.linkLabel}</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                  </Link>
                </div>
              )}
            </div>
          </article>
        </RevealAnimation>

        {/* Secondary Honors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-line pt-10 md:pt-12">
          {secondary.map((award, idx) => (
            <RevealAnimation key={award.index} delay={idx * 0.08}>
              <article
                className={`flex flex-col justify-between gap-6 h-full ${
                  idx === 0 ? "pb-10 md:pb-0 md:pr-10" : "pt-10 md:pt-0 md:pl-10"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-accent" strokeWidth={2.2} />
                      <span className="caps text-[10px] text-gold tabular-nums">
                        {award.date}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      AWARD / {award.index}
                    </span>
                  </div>

                  <div>
                    <h3 className="display-tight text-[clamp(22px,2.4vw,32px)] text-fg">
                      {award.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] font-semibold text-accent">
                      {award.subtitle} · {award.organization}
                    </p>
                  </div>

                  <p className="text-[15px] leading-[1.6] text-fg/85">
                    {award.description}
                  </p>
                </div>

                {award.linkHref && (
                  <div>
                    <a
                      href={award.linkHref}
                      target={award.external ? "_blank" : undefined}
                      rel={award.external ? "noopener noreferrer" : undefined}
                      className="cursor-can-hover btn btn-line min-h-[42px] px-5 text-[11px]"
                    >
                      <span>{award.linkLabel}</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
                    </a>
                  </div>
                )}
              </article>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
