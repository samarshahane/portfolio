"use client";

import {
  useState,
  useEffect,
  createContext,
  ReactNode,
  useContext,
  useRef,
  useCallback,
} from "react";
import { AnimatePresence } from "motion/react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import Loader from "./loader";
import { usePerfProfile } from "@/hooks/use-perf-profile";

type PreloaderContextType = {
  isLoading: boolean;
  loadingPercent: number;
  bypassLoading: () => void;
};

const INITIAL: PreloaderContextType = {
  isLoading: false,
  loadingPercent: 100,
  bypassLoading: () => {},
};

export const preloaderContext = createContext<PreloaderContextType>(INITIAL);

export const usePreloader = () => useContext(preloaderContext);

const LOADING_TIME = 1.0;

function Preloader({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  const isHome = pathname === "/";

  const [isLoading, setIsLoading] = useState(isHome);
  const [loadingPercent, setLoadingPercent] = useState(isHome ? 0 : 100);
  const loadingTween = useRef<gsap.core.Tween | null>(null);
  const loadingPercentRef = useRef<{ value: number }>({ value: 0 });
  const { reducedMotion, ready } = usePerfProfile();

  const bypassLoading = useCallback(() => {
    loadingTween.current?.kill();
    setLoadingPercent(100);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    let raf: number | undefined;
    const scheduleBypass = () => {
      raf = requestAnimationFrame(bypassLoading);
    };

    if (!isHome) {
      scheduleBypass();
      return () => {
        if (raf !== undefined) cancelAnimationFrame(raf);
      };
    }

    try {
      if (sessionStorage.getItem("portfolio:preloader-seen") === "1") {
        scheduleBypass();
        return () => {
          if (raf !== undefined) cancelAnimationFrame(raf);
        };
      }
      sessionStorage.setItem("portfolio:preloader-seen", "1");
    } catch {
      /* sessionStorage unavailable */
    }

    if (ready && reducedMotion) {
      scheduleBypass();
    }

    return () => {
      if (raf !== undefined) cancelAnimationFrame(raf);
    };
  }, [isHome, ready, reducedMotion, bypassLoading]);

  useEffect(() => {
    if (!isHome || !isLoading) return;
    loadingTween.current = gsap.to(loadingPercentRef.current, {
      value: 100,
      duration: LOADING_TIME,
      ease: "power2.inOut",
      onUpdate: () => {
        setLoadingPercent(loadingPercentRef.current.value);
      },
      onComplete: () => {
        setIsLoading(false);
      },
    });
    // Safety net: ensure preloader always exits even if the tab is throttled.
    const safetyTimer = window.setTimeout(
      bypassLoading,
      LOADING_TIME * 1000 + 600
    );
    return () => {
      loadingTween.current?.kill();
      window.clearTimeout(safetyTimer);
    };
  }, [isHome, isLoading, bypassLoading]);

  return (
    <preloaderContext.Provider
      value={{ isLoading, bypassLoading, loadingPercent }}
    >
      <AnimatePresence mode="sync">{isLoading && <Loader />}</AnimatePresence>
      {children}
    </preloaderContext.Provider>
  );
}

export default Preloader;
