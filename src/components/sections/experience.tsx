"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { EXPERIENCE, EXPERIENCE_YEARS } from "@/data/experience";
import { SunSeal } from "@/components/ui/sun-seal";
import RevealAnimation, { BoxReveal } from "@/components/reveal-animations";

export function Experience() {
  const [selectedYear, setSelectedYear] = useState<string>("ALL");
  const [lightboxImg, setLightboxImg] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const filtered =
    selectedYear === "ALL"
      ? EXPERIENCE
      : EXPERIENCE.filter((role) => role.years.includes(selectedYear));

  return (
    <section
      id="experience"
      className="relative z-10 section-pad border-t border-line bg-surface/40"
    >
      <div className="page-shell">
        <div className="flex items-end justify-between gap-6 border-b-2 border-line-strong pb-6 mb-14 md:mb-20">
          <div>
            <p className="caps text-accent mb-3">04 · Journey</p>
            <BoxReveal boxColor="var(--accent)">
              <h2 className="display text-[clamp(34px,6.4vw,92px)] text-fg">
                Experience
              </h2>
            </BoxReveal>
            <p className="mt-4 text-[clamp(15px,1.4vw,18px)] leading-[1.55] text-muted max-w-[54ch]">
              Internships, competitive programming leadership, freelance math
              tutoring, and public speaking across SIES GST and Mumbai.
            </p>
          </div>
          <SunSeal
            label="LOG"
            size="lg"
            variant="rise"
            parallaxOffset={24}
            className="hidden sm:flex h-24 md:h-28"
          />
        </div>

        {/* Sticky 2-column layout with vertical vermilion rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left sticky rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 border-l-2 border-accent pl-6 space-y-6">
            <div>
              <p className="caps text-[11px] text-muted mb-2">Timeline Filter</p>
              <div className="flex flex-wrap gap-2">
                {["ALL", ...EXPERIENCE_YEARS].map((year) => {
                  const active = selectedYear === year;
                  return (
                    <button
                      key={year}
                      type="button"
                      onClick={() => setSelectedYear(year)}
                      className={`cursor-can-hover px-3.5 py-2 border data font-semibold transition-colors ${
                        active
                          ? "bg-accent text-on-accent border-accent"
                          : "border-line text-fg hover:border-line-strong"
                      }`}
                    >
                      {year}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-line">
              <p className="caps text-[10px] text-fg">
                {filtered.length} Role{filtered.length === 1 ? "" : "s"} Shown
              </p>
              <p className="text-[14px] leading-[1.55] text-muted">
                Hardware-to-cloud IoT telemetry, full-stack institutional web
                shipping, 2 years leading Team Arena problem setting, 1-on-1
                mathematics coaching, and stage speaking with NSS.
              </p>
            </div>
          </aside>

          {/* Right stacked roles */}
          <div className="lg:col-span-8 divide-y divide-line border-t lg:border-t-0 border-line">
            {filtered.map((item, idx) => (
              <RevealAnimation key={item.id} delay={idx * 0.05}>
                <article
                  className={`${
                    idx === 0 ? "pt-8 lg:pt-0 pb-12" : "py-12"
                  } space-y-5`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-block w-2.5 h-2.5 rounded-full bg-accent" />
                      <span className="caps text-[10px] text-fg">
                        {item.type}
                      </span>
                    </div>
                    <span className="data font-semibold text-gold tabular-nums">
                      {item.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="display-tight text-[clamp(22px,2.8vw,34px)] text-fg">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 text-[15px] text-muted font-medium">
                      {item.company} · {item.location}
                    </p>
                  </div>

                  <p className="text-[15px] leading-[1.65] text-fg/90 max-w-[64ch]">
                    {item.summary}
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[14.5px] leading-[1.55] text-fg/85"
                      >
                        <span className="mt-2 w-1.5 h-1.5 bg-accent shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Optional NSS 2-photo speaking gallery */}
                  {item.gallery && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                      {item.gallery.map((photo) => (
                        <figure key={photo.src} className="group">
                          <button
                            type="button"
                            onClick={() => setLightboxImg(photo)}
                            aria-label={`Expand photo: ${photo.caption}`}
                            className="cursor-can-hover relative block aspect-[16/10] w-full overflow-hidden border border-line-strong bg-ink text-left"
                          >
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              sizes="(max-width: 640px) 100vw, 35vw"
                              className="object-cover object-top transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
                            />
                            <span className="absolute bottom-2 right-2 w-8 h-8 bg-ink/80 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <Maximize2 className="w-3.5 h-3.5" />
                            </span>
                          </button>
                          <figcaption className="data text-muted mt-2">
                            {photo.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}

                  {item.link && (
                    <div className="pt-2">
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-can-hover btn btn-line min-h-[40px] px-4 text-[11px]"
                      >
                        <span>{item.link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                  {/* 3-column hairline stack grid */}
                  <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 border-t border-line">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] uppercase tracking-wider text-muted pb-2 border-b border-line/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Dialog for NSS speaking photos */}
      <Dialog.Root
        open={Boolean(lightboxImg)}
        onOpenChange={(open) => !open && setLightboxImg(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[130] bg-black/80 backdrop-blur-sm" />
          <Dialog.Content
            className="fixed left-1/2 top-1/2 z-[140] -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-4xl bg-bg border-2 border-line-strong p-4 modall focus:outline-none"
            data-no-custom-cursor="true"
          >
            <div className="flex items-center justify-between mb-3">
              <Dialog.Title className="caps text-[11px] text-fg">
                NSS Volunteer &amp; Public Speaker
              </Dialog.Title>
              <Dialog.Close
                aria-label="Close photo preview"
                className="inline-flex items-center justify-center w-9 h-9 border border-line-strong hover:bg-fg hover:text-bg transition-colors"
              >
                <X className="w-4 h-4" />
              </Dialog.Close>
            </div>
            {lightboxImg && (
              <>
                <div className="relative aspect-[16/10] w-full bg-ink overflow-hidden border border-line">
                  <Image
                    src={lightboxImg.src}
                    alt={lightboxImg.alt}
                    fill
                    sizes="92vw"
                    className="object-contain"
                  />
                </div>
                <Dialog.Description className="data text-muted mt-3">
                  {lightboxImg.caption}
                </Dialog.Description>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
