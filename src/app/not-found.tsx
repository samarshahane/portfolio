import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 bg-bg text-fg text-center">
      <div className="flex items-center justify-center gap-4 sm:gap-8 mb-8 select-none">
        <span className="display text-[clamp(72px,18vw,196px)] leading-none">
          4
        </span>
        <span
          aria-hidden="true"
          className="w-[clamp(64px,15vw,160px)] h-[clamp(64px,15vw,160px)] rounded-full bg-accent text-on-accent flex items-center justify-center caps text-[clamp(12px,2vw,18px)]"
        >
          LOST
        </span>
        <span className="display text-[clamp(72px,18vw,196px)] leading-none">
          4
        </span>
      </div>

      <p className="caps text-[12px] text-muted mb-3">Page Not Found</p>
      <p className="text-[16px] text-fg/80 max-w-[44ch] mb-8">
        The route you requested does not exist on this portfolio. Head back to
        explore projects, awards, and experience.
      </p>

      <Link href="/" className="cursor-can-hover btn btn-sun">
        <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
        <span>Return Home</span>
      </Link>
    </main>
  );
}
