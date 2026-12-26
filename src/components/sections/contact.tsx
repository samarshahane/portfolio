"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { SITE } from "@/data/site";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 bg-accent text-on-accent overflow-hidden"
    >
      {/* Oversized subtle watermark ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-20 -bottom-24 display text-[clamp(220px,36vw,480px)] leading-none text-black/10"
      >
        HI
      </div>

      <div className="page-shell relative z-10 py-[clamp(80px,10vw,148px)]">
        <p className="caps text-[11px] text-white/85 mb-6">06 · Contact</p>

        <h2 className="display text-[clamp(36px,7.8vw,118px)] leading-[0.88] max-w-[14ch]">
          <span className="text-white">LET&apos;S BUILD </span>
          <span className="text-[#0c0c0c]">SOMETHING </span>
          <span className="text-white">IMPACTFUL</span>
          <span className="text-[#0c0c0c]">?</span>
        </h2>

        <p className="mt-8 text-[clamp(16px,1.5vw,19px)] leading-[1.6] text-white/90 max-w-[54ch]">
          Open to AI Product Engineer, APM, ML, and Data Science roles &amp;
          collaborations. Let&apos;s talk about building products that combine
          rigor, clarity, and measurable impact.
        </p>

        {/* Action row */}
        <div className="mt-12 pt-10 border-t border-white/30 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="cursor-can-hover btn btn-paper"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={2.5} />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" strokeWidth={2.2} />
                  <span className="normal-case font-sans font-bold tracking-normal text-[14px]">
                    {SITE.email}
                  </span>
                </>
              )}
            </button>

            <a
              href={`mailto:${SITE.email}`}
              className="cursor-can-hover btn border-2 border-white text-white hover:bg-white hover:text-[#0c0c0c]"
              aria-label="Open email client"
            >
              <Mail className="w-4 h-4" strokeWidth={2.2} />
              <span>Email</span>
            </a>

            {/* 2-option split CV download buttons */}
            <div
              className="inline-flex flex-wrap border-2 border-[#0c0c0c]"
              role="group"
              aria-label="Download resume options"
            >
              <a
                href={SITE.links.aiDsResume}
                download="Samar_Shahane_AI_DS_Resume.pdf"
                className="cursor-can-hover btn btn-ink border-0 border-r border-white/25 min-h-[44px]"
              >
                <span>AI &amp; DS CV</span>
                <ArrowDown className="w-4 h-4 arrow-down" strokeWidth={2.5} />
              </a>
              <a
                href={SITE.links.productResume}
                download="Samar_Shahane_Product_PM_Resume.pdf"
                className="cursor-can-hover btn btn-ink border-0 min-h-[44px]"
              >
                <span>Product / PM CV</span>
                <ArrowDown className="w-4 h-4 arrow-down" strokeWidth={2.5} />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-2">
            <a
              href={SITE.phoneHref}
              className="cursor-can-hover inline-flex items-center gap-2 caps text-[12px] text-white hover:text-[#0c0c0c] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={2.5} />
              <span>{SITE.phoneDisplay}</span>
            </a>

            <a
              href={SITE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-can-hover inline-flex items-center gap-1.5 caps text-[12px] text-white hover:text-[#0c0c0c] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
            </a>

            <a
              href={SITE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-can-hover inline-flex items-center gap-1.5 caps text-[12px] text-white hover:text-[#0c0c0c] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
            </a>

            <a
              href={SITE.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-can-hover inline-flex items-center gap-1.5 caps text-[12px] text-white hover:text-[#0c0c0c] transition-colors"
            >
              <span>Instagram</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
