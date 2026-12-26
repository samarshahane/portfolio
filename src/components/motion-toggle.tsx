"use client";

import { Sparkles, Pause } from "lucide-react";
import {
  setMotionPreference,
  usePerfProfile,
} from "@/hooks/use-perf-profile";

export function MotionToggle({ className = "" }: { className?: string }) {
  const { reducedMotion } = usePerfProfile();

  const toggle = () => {
    setMotionPreference(reducedMotion ? "on" : "off");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={reducedMotion ? "Enable motion effects" : "Reduce motion effects"}
      title={reducedMotion ? "Enable motion" : "Reduce motion"}
      className={`cursor-can-hover inline-flex items-center justify-center w-10 h-10 border border-line hover:border-line-strong text-fg transition-colors ${className}`}
    >
      {reducedMotion ? (
        <Pause className="w-4 h-4" strokeWidth={2} />
      ) : (
        <Sparkles className="w-4 h-4" strokeWidth={2} />
      )}
    </button>
  );
}
