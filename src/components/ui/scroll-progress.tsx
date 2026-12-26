"use client";

import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollProgress({ className = "" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 h-[3px] bg-accent origin-left z-[95] pointer-events-none ${className}`}
      style={{ scaleX }}
    />
  );
}
