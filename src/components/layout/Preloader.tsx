"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SITE_CONFIG } from "@/data/content";
import { MOTION_EASE } from "@/lib/motion";
import { useSmoothScroll } from "./SmoothScroll";

const SESSION_KEY = "pixv_preloader_seen";

export function Preloader() {
  const { pause, resume, markPreloaderDone, prefersReducedMotion } =
    useSmoothScroll();
  const [mode, setMode] = useState<"pending" | "full" | "short" | "done">(
    "pending"
  );
  const [showSkip, setShowSkip] = useState(false);
  const hasPlayedRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const exitIntro = useCallback(() => {
    sessionStorage.setItem(SESSION_KEY, "1");
    setMode("done");
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (prefersReducedMotion) {
        setMode("done");
        markPreloaderDone();
        return;
      }
      const seen = sessionStorage.getItem(SESSION_KEY) === "1";
      pause();
      document.body.style.overflow = "hidden";
      setMode(seen ? "short" : "full");
    });

    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = "";
    };
  }, [markPreloaderDone, pause, prefersReducedMotion]);

  useEffect(() => {
    if (mode === "short") {
      const timer = setTimeout(exitIntro, 1300);
      return () => clearTimeout(timer);
    }
    if (mode === "full") {
      const skipTimer = setTimeout(() => setShowSkip(true), 400);

      // Explicitly trigger play (handles browsers requiring programmatic play)
      const vid = videoRef.current;
      if (vid) {
        vid.play().catch(() => {
          exitIntro();
        });
      }

      // If video has not started playing within 3.5s (e.g. slow network), exit cleanly
      const stallTimer = setTimeout(() => {
        if (!hasPlayedRef.current) {
          exitIntro();
        }
      }, 3500);

      const fallbackTimer = setTimeout(exitIntro, 15000);
      return () => {
        clearTimeout(skipTimer);
        clearTimeout(stallTimer);
        clearTimeout(fallbackTimer);
      };
    }
  }, [mode, exitIntro]);

  const handleExitComplete = () => {
    document.body.style.overflow = "";
    resume();
    markPreloaderDone();
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {(mode === "full" || mode === "short") && (
        <motion.div
          key="pixv-preloader"
          aria-label="Pix V Creations opening video"
          initial={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            opacity: 0,
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.75, ease: MOTION_EASE },
          }}
          className="fixed inset-0 z-50 bg-[#0b0b0c] flex flex-col items-center justify-center overflow-hidden select-none"
        >
          {mode === "short" ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: MOTION_EASE }}
              className="text-center space-y-2 px-6"
            >
              <p className="font-sans text-2xl sm:text-3xl font-medium tracking-[0.18em] uppercase text-[#ede8df]">
                {SITE_CONFIG.name}
              </p>
              <p className="text-[10px] uppercase tracking-[0.35em] text-amber-400">
                {SITE_CONFIG.tagline}
              </p>
            </motion.div>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                preload="auto"
                poster="/images/hero-logo.jpg"
                onPlaying={() => {
                  hasPlayedRef.current = true;
                }}
                onEnded={exitIntro}
                onError={exitIntro}
                className="w-full h-full object-cover"
              >
                <source src="/videos/intro.mp4" type="video/mp4" />
              </video>

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/55 via-transparent to-[#0b0b0c]/30"
                aria-hidden="true"
              />

              <motion.button
                type="button"
                onClick={exitIntro}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: showSkip ? 1 : 0, y: showSkip ? 0 : 8 }}
                transition={{ duration: 0.35, ease: MOTION_EASE }}
                className="fixed bottom-8 right-6 sm:right-10 z-20 rounded-full px-5 py-2 border border-white/15 bg-[#0b0b0c]/80 backdrop-blur-md text-[11px] uppercase tracking-[0.22em] text-[#ede8df] hover:border-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                style={{ pointerEvents: showSkip ? "auto" : "none" }}
              >
                Skip Intro →
              </motion.button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
