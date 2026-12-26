"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import {
  MORE_EXPERIMENTS,
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { SunSeal } from "@/components/ui/sun-seal";
import { ProjectCover } from "@/components/ui/project-cover";
import { ProjectVideo } from "@/components/ui/project-video";
import RevealAnimation, { BoxReveal } from "@/components/reveal-animations";

const FILTER_TABS: ProjectCategory[] = [
  "ALL",
  "AI & LLM",
  "PRODUCT & UX",
  "ML & DATA",
  "IOT & FULL-STACK",
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("ALL");

  const visibleProjects =
    activeFilter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroups.includes(activeFilter));

  return (
    <section id="projects" className="relative z-10 section-pad border-t border-line">
      <div className="page-shell">
        {/* Section header */}
        <div className="flex items-end justify-between gap-6 border-b-2 border-line-strong pb-6 mb-10 md:mb-12">
          <div>
            <p className="caps text-accent mb-3">03 · Selected Work</p>
            <BoxReveal boxColor="var(--accent)">
              <h2 className="display text-[clamp(34px,6.4vw,92px)] text-fg">
                Projects
              </h2>
            </BoxReveal>
            <p className="mt-4 text-[clamp(15px,1.4vw,18px)] leading-[1.55] text-muted max-w-[54ch]">
              Eight builds spanning autonomous space AI, source-grounded LLM
              verification, assistive vision, IoT safety, rural commerce, and
              institutional product design.
            </p>
          </div>
          <SunSeal
            label="LAB"
            size="lg"
            variant="rise"
            parallaxOffset={24}
            className="hidden sm:flex h-24 md:h-28"
          />
        </div>

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2 mb-14 md:mb-20"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab)}
                className={`cursor-can-hover px-4 py-2.5 border caps text-[11px] transition-colors ${
                  active
                    ? "bg-fg text-bg border-fg"
                    : "bg-transparent text-fg border-line hover:border-line-strong"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Asymmetric 12-column project rows */}
        <div className="space-y-20 md:space-y-28">
          {visibleProjects.map((project, i) => (
            <RevealAnimation key={project.slug} delay={Math.min(i * 0.04, 0.16)}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Media column (7 cols) */}
                <div className="lg:col-span-7 relative">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block relative aspect-[16/10] w-full overflow-hidden border border-line-strong bg-ink group"
                    aria-label={`View ${project.title} case study`}
                  >
                    {project.videoSrc ? (
                      <ProjectVideo
                        src={project.videoSrc}
                        poster={project.videoPoster ?? project.heroImage}
                        alt={project.title}
                      />
                    ) : project.heroImage ? (
                      <Image
                        src={project.heroImage}
                        alt={project.heroImageCaption ?? project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-center transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                      />
                    ) : (
                      <ProjectCover
                        index={project.index}
                        title={project.shortTitle}
                        eyebrow={project.eyebrow}
                        tags={project.stack}
                        accentPattern={project.coverPattern}
                        className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.015]"
                      />
                    )}
                  </Link>

                  {/* Overlapping circular vermilion index seal (01-08) */}
                  <SunSeal
                    label={project.index}
                    size="md"
                    parallaxOffset={22}
                    className="hidden sm:flex absolute -top-6 -right-6 z-10 pointer-events-none"
                  />
                </div>

                {/* Details column (5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="inline-flex items-center gap-1.5 caps text-[10px] text-fg">
                      <span className="w-2 h-2 rounded-full bg-accent" />
                      {project.status}
                    </span>
                    <span className="text-line">/</span>
                    <span className="data uppercase text-muted">
                      {project.categoryLabel}
                    </span>
                    <span className="text-line">/</span>
                    <span className="data font-semibold text-gold tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="display-tight text-[clamp(24px,2.9vw,40px)] text-fg">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-accent transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-[15px] leading-[1.65] text-fg/85">
                    {project.summary}
                  </p>

                  {project.recognition && (
                    <p className="border-l-2 border-gold pl-3 text-[13px] font-medium text-gold">
                      {project.recognition}
                    </p>
                  )}

                  {/* Top-bordered horizontal stack strip */}
                  <div className="pt-4 border-t border-line flex flex-wrap gap-x-4 gap-y-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] uppercase tracking-wider text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action row */}
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="cursor-can-hover btn btn-sun min-h-[44px] px-5 text-[11px]"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-can-hover btn btn-line min-h-[44px] px-5 text-[11px]"
                      >
                        <span>Visit Live</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
                      </a>
                    )}

                    {project.figmaUrl && (
                      <a
                        href={project.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-can-hover btn btn-line min-h-[44px] px-5 text-[11px]"
                      >
                        <span>Open Figma</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-can-hover btn btn-line min-h-[44px] px-4 text-[11px]"
                        aria-label={`${project.shortTitle} GitHub repository`}
                      >
                        <Github className="w-4 h-4" strokeWidth={2} />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </RevealAnimation>
          ))}
        </div>

        {/* Compact More Experiments strip (OCR Text Extraction only) */}
        <RevealAnimation>
          <div className="mt-20 pt-10 border-t-2 border-line-strong">
            <p className="caps text-[11px] text-muted mb-6">
              More Experiments
            </p>
            <div className="divide-y divide-line border-y border-line">
              {MORE_EXPERIMENTS.map((exp) => (
                <div
                  key={exp.title}
                  className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    {exp.image && (
                      <div className="relative w-full sm:w-44 aspect-[16/10] shrink-0 border border-line-strong overflow-hidden bg-surface">
                        <Image
                          src={exp.image}
                          alt={exp.title}
                          fill
                          sizes="176px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="display-tight text-[20px] md:text-[24px] text-fg">
                          {exp.title}
                        </h3>
                        <span className="font-mono text-[11px] uppercase text-muted">
                          {exp.category}
                        </span>
                      </div>
                      <p className="text-[14px] text-fg/80 max-w-[54ch]">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    <a
                      href={exp.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-can-hover btn btn-line min-h-[40px] px-4 text-[11px]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={exp.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-can-hover btn btn-line min-h-[40px] px-4 text-[11px]"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Repo</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
}
