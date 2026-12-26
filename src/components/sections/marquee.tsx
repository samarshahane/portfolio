import { SITE } from "@/data/site";

export function Marquee() {
  const repeated = [...SITE.marquee, ...SITE.marquee];

  return (
    <section
      aria-label="Core focus and technical stack"
      className="relative z-10 w-full bg-ink text-[#f5f4f0] border-y border-line overflow-hidden marquee-track"
    >
      <div className="py-6 md:py-7 flex w-max marquee-inner animate-marquee">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center shrink-0"
          >
            <span className="display text-[clamp(22px,3vw,36px)] tracking-[-0.02em] px-6 md:px-8 whitespace-nowrap">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="inline-block w-[0.55em] h-[0.55em] rounded-full bg-accent text-[clamp(22px,3vw,36px)] shrink-0"
            />
          </span>
        ))}
      </div>
    </section>
  );
}
