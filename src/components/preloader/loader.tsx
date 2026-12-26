"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { opacity } from "./anim";
import { usePreloader } from "./index";

export default function Loader() {
  const { loadingPercent } = usePreloader();
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 240} 0 ${dimension.height} L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

  const curve = {
    initial: {
      d: initialPath,
    },
    exit: {
      d: targetPath,
      transition: {
        duration: 0.65,
        ease: [0.76, 0, 0.24, 1] as const,
      },
    },
  };

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{
        y: "calc(-100% - 300px)",
        transition: {
          duration: 0.75,
          ease: [0.76, 0, 0.24, 1] as const,
          delay: 0.1,
        },
      }}
      className="fixed left-0 top-0 w-screen h-[100dvh] z-[99] flex items-center justify-center bg-bg text-fg pointer-events-auto"
      aria-label="Loading portfolio"
    >
      {dimension.width > 0 && (
        <>
          <motion.div
            variants={opacity}
            initial="initial"
            animate="enter"
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            className="relative z-10 flex flex-col items-center gap-4 px-6 text-center"
          >
            <div className="flex items-center gap-3">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-accent" />
              <span className="caps text-muted">Samar Shahane</span>
            </div>
            <p className="font-mono text-xs tracking-widest uppercase text-muted">
              AI Product Engineer · PM · ML · Data Science
            </p>
          </motion.div>

          <motion.p
            variants={opacity}
            initial="initial"
            animate="enter"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-10 display text-[clamp(44px,8vw,84px)] tabular-nums text-fg"
          >
            {Math.min(Math.round(loadingPercent), 100)}
            <span className="text-accent text-[0.55em] ml-1">%</span>
          </motion.p>

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-full"
            style={{ height: "calc(100% + 240px)" }}
          >
            <motion.path
              variants={curve}
              initial="initial"
              exit="exit"
              fill="var(--bg)"
            />
          </svg>
        </>
      )}
    </motion.div>
  );
}
