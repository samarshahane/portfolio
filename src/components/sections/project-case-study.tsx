"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Moon, Sun } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectCover } from "@/components/ui/project-cover";
import { ProjectVideo } from "@/components/ui/project-video";
import { SunSeal } from "@/components/ui/sun-seal";
import { Footer } from "@/components/layout/footer";

interface Props {
  project: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectCaseStudy({ project, nextProject }: Props) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [activeSection, setActiveSection] = useState<string>(
    project.sections[0]?.id ?? ""
  );

  useEffect(() => {
    const els = project.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project.sections]);

  return (
    <>
      {/* Dedicated project top bar mirroring Sharujan case-study header */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-bg border-b border-line">
        <div className="page-shell h-full flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="cursor-can-hover inline-flex items-center gap-3 group"
          >
            <span className="w-9 h-9 rounded-full bg-accent text-on-accent inline-flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-0.5">
              <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
            </span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="caps text-[10px] text-fg">Back</span>
              <span className="data text-muted">Portfolio</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            <span className="caps text-[11px] text-fg">
              {project.shortTitle}
            </span>
            <span className="text-muted">/</span>
            <span className="data text-muted uppercase">Overview</span>
          </div>

          <div className="flex items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-can-hover btn btn-sun min-h-[38px] px-4 text-[10px]"
              >
                <span className="hidden sm:inline">Visit Live</span>
                <span className="sm:hidden">Live</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {project.figmaUrl && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-can-hover btn btn-sun min-h-[38px] px-4 text-[10px]"
              >
                <span>Figma</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {!project.liveUrl && !project.figmaUrl && project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-can-hover btn btn-sun min-h-[38px] px-4 text-[10px]"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Code</span>
              </a>
            )}
            <button
              type="button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle color theme"
              className="cursor-can-hover inline-flex items-center justify-center w-9 h-9 border border-line hover:border-line-strong text-fg"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 pt-24 md:pt-28 pb-20">
        <div className="page-shell">
          {/* Case study hero */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b-2 border-line-strong">
            <div className="space-y-4 max-w-[820px]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 caps text-[10px] text-accent">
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

              <h1 className="display text-[clamp(30px,5.4vw,76px)] text-fg">
                {project.title}
              </h1>

              <p className="text-[clamp(16px,1.5vw,20px)] leading-[1.6] text-fg/85 measure">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-can-hover btn btn-sun"
                  >
                    <span>Open Live App</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {project.figmaUrl && (
                  <a
                    href={project.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-can-hover btn btn-sun"
                  >
                    <span>Open Figma Design</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-can-hover btn btn-line"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </div>

            <SunSeal
              label={project.index}
              size="lg"
              parallaxOffset={18}
              className="hidden md:flex shrink-0"
            />
          </div>

          {/* 4-column Problem / Solution / My Role / Outcome strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:gap-8 py-10 border-b border-line">
            {[
              { label: "Problem", text: project.overview.problem },
              { label: "Solution", text: project.overview.solution },
              { label: "My Role", text: project.overview.myRole },
              { label: "Outcome", text: project.overview.outcome },
            ].map((block) => (
              <div key={block.label} className="pt-6 md:pt-0 space-y-2">
                <p className="caps text-[10px] text-accent">{block.label}</p>
                <p className="text-[14.5px] leading-[1.6] text-fg/85">
                  {block.text}
                </p>
              </div>
            ))}
          </div>

          {/* Metadata matrix */}
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-b border-line">
            <div>
              <dt className="caps text-[10px] text-muted">Role</dt>
              <dd className="text-[14px] font-medium text-fg mt-1">
                {project.meta.role}
              </dd>
            </div>
            <div>
              <dt className="caps text-[10px] text-muted">Focus</dt>
              <dd className="text-[14px] font-medium text-fg mt-1">
                {project.meta.focus}
              </dd>
            </div>
            <div>
              <dt className="caps text-[10px] text-muted">Status</dt>
              <dd className="text-[14px] font-medium text-fg mt-1">
                {project.meta.status}
              </dd>
            </div>
            <div>
              <dt className="caps text-[10px] text-muted">Year</dt>
              <dd className="text-[14px] font-medium text-gold tabular-nums mt-1">
                {project.meta.year}
              </dd>
            </div>
          </dl>

          {/* Hero media well */}
          <figure className="my-12 border border-line-strong bg-ink overflow-hidden">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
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
                  sizes="(max-width: 1440px) 100vw, 1344px"
                  className="object-cover object-center"
                  priority
                />
              ) : (
                <ProjectCover
                  index={project.index}
                  title={project.title}
                  eyebrow={project.eyebrow}
                  tags={project.stack}
                  accentPattern={project.coverPattern}
                />
              )}
            </div>
            {project.heroImageCaption && (
              <figcaption className="px-5 py-3 bg-bg border-t border-line data text-muted">
                {project.heroImageCaption}
              </figcaption>
            )}
          </figure>

          {/* Optional extra gallery screenshots (e.g., DumpWatch complaint workflow) */}
          {project.secondaryImages && project.secondaryImages.length > 0 && (
            <div className="grid grid-cols-1 gap-6 mb-12">
              {project.secondaryImages.map((img) => (
                <figure
                  key={img.src}
                  className="border border-line-strong bg-ink overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1440px) 100vw, 1344px"
                      className="object-cover object-center"
                    />
                  </div>
                  <figcaption className="px-5 py-3 bg-bg border-t border-line data text-muted">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* Sticky Table of Contents + Documentation body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8">
            <aside className="lg:col-span-3 lg:sticky lg:top-24 self-start space-y-5">
              <p className="caps text-[10px] text-muted">Contents</p>
              <nav
                aria-label="Case study sections"
                className="flex flex-col border-l border-line"
              >
                {project.sections.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={`cursor-can-hover pl-4 py-2 text-[13px] transition-colors border-l-2 -ml-[1px] ${
                        isActive
                          ? "border-accent text-fg font-semibold"
                          : "border-transparent text-muted hover:text-fg"
                      }`}
                    >
                      {section.label}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-line">
                <p className="caps text-[10px] text-muted mb-3">Stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] uppercase px-2 py-1 border border-line text-fg/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9 space-y-14">
              {project.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 space-y-5"
                >
                  <p className="caps text-[10px] text-accent">{section.label}</p>
                  <h2 className="display-tight text-[clamp(24px,3.2vw,40px)] text-fg">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-[16px] leading-[1.7] text-fg/85 measure"
                    >
                      {p}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-3 pt-1 measure">
                      {section.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 text-[15.5px] leading-[1.6] text-fg/90"
                        >
                          <span className="mt-2.5 w-1.5 h-1.5 bg-accent shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.code && (
                    <div
                      data-no-custom-cursor="true"
                      className="border border-line-strong bg-ink text-[#f5f4f0] overflow-hidden max-w-[740px]"
                    >
                      <div className="px-4 py-2.5 border-b border-white/15 flex items-center justify-between">
                        <span className="font-mono text-[11px] text-[#c9a54a]">
                          {section.code.title}
                        </span>
                        <span className="font-mono text-[10px] uppercase text-white/60">
                          {section.code.language}
                        </span>
                      </div>
                      <pre className="p-5 overflow-x-auto text-[13px] leading-[1.65] font-mono">
                        <code>{section.code.content}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>

          {/* Next Project editorial navigation */}
          <div className="mt-24 pt-12 border-t-2 border-line-strong flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="caps text-[10px] text-muted mb-2">
                Next Project · {nextProject.index}
              </p>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="cursor-can-hover display text-[clamp(28px,4.5vw,58px)] text-fg hover:text-accent transition-colors inline-block"
              >
                {nextProject.shortTitle}
              </Link>
            </div>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="cursor-can-hover btn btn-sun self-start sm:self-end"
            >
              <span>Read Case Study</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
