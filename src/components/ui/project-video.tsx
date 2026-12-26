"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

interface ProjectVideoProps {
  src: string;
  poster?: string;
  alt: string;
  className?: string;
}

/**
 * Zero-delay lazy-loaded video player:
 * - Renders instant poster frame on initial paint (0 video bytes downloaded).
 * - Only attaches video `src` and plays once scrolled into the viewport.
 * - Auto-pauses when scrolled out of view to keep frame pacing silky smooth.
 * - Respects prefers-reduced-motion.
 */
export function ProjectVideo({
  src,
  poster,
  alt,
  className = "",
}: ProjectVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { reducedMotion } = usePerfProfile();
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (!reducedMotion && !userPaused && videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        } else if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
      },
      { rootMargin: "160px 0px", threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, userPaused]);

  const togglePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (!shouldLoad) {
      setShouldLoad(true);
      setUserPaused(false);
      requestAnimationFrame(() => v.play().catch(() => {}));
      return;
    }
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full bg-ink overflow-hidden ${className}`}
    >
      <video
        ref={videoRef}
        src={shouldLoad ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="w-full h-full object-cover"
      />
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause project video" : "Play project video"}
        className="absolute bottom-3 right-3 z-20 w-9 h-9 bg-ink/80 text-white border border-white/25 inline-flex items-center justify-center hover:bg-accent hover:border-accent transition-colors"
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5" strokeWidth={2.5} />
        ) : (
          <Play className="w-3.5 h-3.5 ml-0.5" strokeWidth={2.5} />
        )}
      </button>
    </div>
  );
}
