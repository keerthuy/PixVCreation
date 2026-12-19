"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/utils";

interface SmoothScrollContextValue {
  pause: () => void;
  resume: () => void;
  scrollTo: (target: string | number | HTMLElement) => void;
  preloaderDone: boolean;
  markPreloaderDone: () => void;
  prefersReducedMotion: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  pause: () => {},
  resume: () => {},
  scrollTo: () => {},
  preloaderDone: false,
  markPreloaderDone: () => {},
  prefersReducedMotion: false,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [preloaderExited, setPreloaderExited] = useState(false);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const markPreloaderDone = useCallback(() => {
    setPreloaderExited(true);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const pause = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const resume = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement) => {
      const jump = () => {
        if (typeof target === "number") {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { immediate: true });
          } else {
            window.scrollTo({ top: target, behavior: "auto" });
          }
          return;
        }
        const el =
          typeof target === "string" ? document.querySelector(target) : target;
        if (!el) return;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el as HTMLElement, { immediate: true });
        } else {
          el.scrollIntoView({ behavior: "auto" });
        }
      };

      if (prefersReducedMotion) {
        jump();
        return;
      }

      const main = document.getElementById("main-content");
      if (!main) {
        jump();
        return;
      }

      main.style.transition = "opacity 240ms cubic-bezier(0.22, 1, 0.36, 1)";
      main.style.opacity = "0";

      setTimeout(() => {
        jump();
        requestAnimationFrame(() => {
          main.style.transition = "opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)";
          main.style.opacity = "1";
        });
      }, 240);
    },
    [prefersReducedMotion]
  );

  return (
    <SmoothScrollContext.Provider
      value={{
        pause,
        resume,
        scrollTo,
        preloaderDone: prefersReducedMotion || preloaderExited,
        markPreloaderDone,
        prefersReducedMotion,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
