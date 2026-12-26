"use client";

import Particles from "@/components/Particles";
import ElasticCursor from "@/components/ui/ElasticCursor";
import ScrollProgress from "@/components/ui/scroll-progress";
import { usePerfProfile } from "@/hooks/use-perf-profile";

export default function AppOverlays() {
  const { particleCount, maxDpr, disableDecorative } = usePerfProfile();

  return (
    <>
      {particleCount > 0 && (
        <Particles
          className="fixed inset-0 z-0 opacity-70"
          quantity={particleCount}
          maxDpr={maxDpr}
        />
      )}
      <ScrollProgress />
      {!disableDecorative && <ElasticCursor />}
    </>
  );
}
