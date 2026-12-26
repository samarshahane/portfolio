"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { cn } from "@/lib/utils";

interface SunSealProps {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  parallaxOffset?: number;
  variant?: "solid" | "rise";
}

const SIZE_CLASSES = {
  sm: "w-14 h-14 text-[14px]",
  md: "w-20 h-20 md:w-24 md:h-24 text-[18px] md:text-[22px]",
  lg: "w-24 h-24 md:w-32 md:h-32 text-[22px] md:text-[28px]",
};

export function SunSeal({
  label,
  size = "md",
  className,
  parallaxOffset = 28,
  variant = "solid",
}: SunSealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = usePerfProfile();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [parallaxOffset, -parallaxOffset]
  );

  if (variant === "rise") {
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden flex items-end justify-end shrink-0",
          className
        )}
        aria-hidden="true"
      >
        <motion.div
          style={{ y }}
          className={cn(
            "rounded-full bg-accent text-on-accent flex items-center justify-center font-display font-extrabold tracking-tight select-none tabular-nums translate-y-1/4",
            SIZE_CLASSES[size]
          )}
        >
          {label}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      aria-hidden="true"
      className={cn(
        "rounded-full bg-accent text-on-accent flex items-center justify-center font-display font-extrabold tracking-tight select-none tabular-nums shadow-none",
        SIZE_CLASSES[size],
        className
      )}
    >
      {label}
    </motion.div>
  );
}
