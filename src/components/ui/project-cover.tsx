import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  index: string;
  title: string;
  eyebrow: string;
  tags: string[];
  accentPattern?: "orbit" | "grid" | "signal" | "nodes" | "chart" | "wave" | "bars" | "radar";
  className?: string;
}

export function ProjectCover({
  index,
  title,
  eyebrow,
  tags,
  accentPattern = "grid",
  className,
}: ProjectCoverProps) {
  return (
    <div
      className={cn(
        "relative w-full h-full bg-ink text-[#f5f4f0] overflow-hidden flex flex-col justify-between p-6 md:p-10 select-none",
        className
      )}
    >
      {/* Subtle geometric background artwork tailored per project */}
      {accentPattern === "orbit" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 800 500"
          className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        >
          <circle cx="560" cy="250" r="190" fill="none" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="560" cy="250" r="120" fill="none" stroke="#f5f4f0" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="560" cy="250" r="56" fill="var(--accent)" opacity="0.22" />
          <path d="M 140 390 Q 340 340 480 265 T 640 160" fill="none" stroke="#c9a54a" strokeWidth="2.5" strokeDasharray="8 6" />
          <circle cx="480" cy="265" r="5" fill="#c9a54a" />
          <circle cx="640" cy="160" r="7" fill="var(--accent)" />
        </svg>
      )}
      {accentPattern === "grid" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 800 500"
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 90} y1="0" x2={i * 90} y2="500" stroke="#f5f4f0" strokeWidth="0.7" />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 85} x2="800" y2={i * 85} stroke="#f5f4f0" strokeWidth="0.7" />
          ))}
          <rect x="450" y="85" width="180" height="255" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
          <line x1="470" y1="150" x2="605" y2="150" stroke="#c9a54a" strokeWidth="3" />
          <line x1="470" y1="190" x2="575" y2="190" stroke="#f5f4f0" strokeWidth="2" />
          <line x1="470" y1="230" x2="610" y2="230" stroke="var(--accent)" strokeWidth="3" />
          <line x1="470" y1="270" x2="545" y2="270" stroke="#f5f4f0" strokeWidth="2" />
        </svg>
      )}
      {accentPattern === "radar" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 800 500"
          className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        >
          <circle cx="580" cy="240" r="60" fill="none" stroke="#f5f4f0" strokeWidth="1" />
          <circle cx="580" cy="240" r="130" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="10 8" />
          <circle cx="580" cy="240" r="210" fill="none" stroke="#f5f4f0" strokeWidth="0.8" />
          <rect x="520" y="180" width="90" height="120" fill="none" stroke="#c9a54a" strokeWidth="2.5" />
          <line x1="370" y1="240" x2="790" y2="240" stroke="#f5f4f0" strokeWidth="0.7" />
          <line x1="580" y1="30" x2="580" y2="450" stroke="#f5f4f0" strokeWidth="0.7" />
        </svg>
      )}
      {accentPattern === "signal" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 800 500"
          className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        >
          <polyline
            points="40,340 180,340 230,220 270,390 320,160 365,310 420,310 480,250 540,250 580,120 620,370 670,290 780,290"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
          />
          <circle cx="580" cy="120" r="10" fill="#c9a54a" />
          <circle cx="580" cy="120" r="28" fill="none" stroke="#c9a54a" strokeWidth="1.5" />
        </svg>
      )}
      {accentPattern === "nodes" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 800 500"
          className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        >
          <line x1="460" y1="140" x2="620" y2="220" stroke="#f5f4f0" strokeWidth="1.5" />
          <line x1="620" y1="220" x2="520" y2="350" stroke="#f5f4f0" strokeWidth="1.5" />
          <line x1="520" y1="350" x2="460" y2="140" stroke="var(--accent)" strokeWidth="2" />
          <line x1="620" y1="220" x2="720" y2="140" stroke="#c9a54a" strokeWidth="1.5" />
          <circle cx="460" cy="140" r="14" fill="var(--accent)" />
          <circle cx="620" cy="220" r="20" fill="none" stroke="#f5f4f0" strokeWidth="2.5" />
          <circle cx="520" cy="350" r="12" fill="#c9a54a" />
          <circle cx="720" cy="140" r="9" fill="#f5f4f0" />
        </svg>
      )}
      {accentPattern === "wave" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 800 500"
          className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        >
          <rect x="420" y="90" width="300" height="220" fill="none" stroke="#f5f4f0" strokeWidth="2" />
          <rect x="450" y="120" width="120" height="75" fill="var(--accent)" opacity="0.5" />
          <rect x="585" y="120" width="105" height="75" fill="none" stroke="#c9a54a" strokeWidth="2" />
          <rect x="450" y="210" width="240" height="70" fill="none" stroke="#f5f4f0" strokeWidth="1.2" />
        </svg>
      )}
      {accentPattern === "chart" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 800 500"
          className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        >
          <rect x="440" y="260" width="38" height="140" fill="#f5f4f0" opacity="0.3" />
          <rect x="495" y="210" width="38" height="190" fill="#f5f4f0" opacity="0.45" />
          <rect x="550" y="170" width="38" height="230" fill="#c9a54a" opacity="0.7" />
          <rect x="605" y="110" width="38" height="290" fill="var(--accent)" />
          <polyline
            points="440,290 514,225 569,185 624,120 700,90"
            fill="none"
            stroke="#f5f4f0"
            strokeWidth="2.5"
          />
        </svg>
      )}
      {accentPattern === "bars" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 800 500"
          className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        >
          {[140, 220, 310, 180, 270].map((w, i) => (
            <rect
              key={i}
              x="400"
              y={100 + i * 56}
              width={w}
              height="26"
              fill={i === 2 ? "var(--accent)" : i === 4 ? "#c9a54a" : "#f5f4f0"}
              opacity={i === 2 ? 0.9 : 0.35}
            />
          ))}
        </svg>
      )}

      {/* Top metadata row */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5f4f0]/75">
          {eyebrow}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c9a54a] tabular-nums">
          CASE / {index}
        </span>
      </div>

      {/* Center monumental title */}
      <div className="relative z-10 max-w-[14ch]">
        <p className="display text-[clamp(26px,3.2vw,46px)] leading-[0.95] text-[#f5f4f0]">
          {title}
        </p>
      </div>

      {/* Bottom tags */}
      <div className="relative z-10 flex flex-wrap gap-2">
        {tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-[#f5f4f0]/25 text-[#f5f4f0]/85"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
