"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MOTION_EASE } from "@/lib/motion";
import { useSmoothScroll } from "./SmoothScroll";

const SESSION_KEY = "pixv_preloader_seen";
const BRAND_LETTERS = "PIX V CREATIONS".split("");

export function Preloader() {
  const { pause, resume, markPreloaderDone, prefersReducedMotion } =
    useSmoothScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (prefersReducedMotion) {
        markPreloaderDone();
        return;
      }
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        markPreloaderDone();
        return;
      }
      pause();
      document.body.style.overflow = "hidden";
      setVisible(true);

      const timer = setTimeout(() => {
        sessionStorage.setItem(SESSION_KEY, "1");
        setVisible(false);
      }, 2200);

      return () => clearTimeout(timer);
    });

    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = "";
    };
  }, [markPreloaderDone, pause, prefersReducedMotion]);

  const handleExitComplete = () => {
    document.body.style.overflow = "";
    resume();
    markPreloaderDone();
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {visible && (
        <motion.div
          key="pixv-preloader"
          aria-label="Loading PIX V CREATIONS"
          initial={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            opacity: 0,
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.65, ease: MOTION_EASE },
          }}
          className="fixed inset-0 z-50 bg-[#0b0b0c] flex flex-col items-center justify-center px-6 select-none"
        >
          {/* Camera Aperture Iris Animation */}
          <div className="relative flex items-center justify-center mb-7">
            <motion.div
              initial={{ scale: 0.4, opacity: 0.8 }}
              animate={{ scale: [0.4, 1.3, 1], opacity: [0.8, 0.4, 0.2] }}
              transition={{ duration: 1.1, ease: MOTION_EASE }}
              className="absolute w-28 h-28 rounded-full bg-amber-500/30 blur-2xl"
            />
            <motion.svg
              viewBox="0 0 100 100"
              className="w-20 h-20 text-amber-400"
              initial={{ scale: 0.5, rotate: -60, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: MOTION_EASE }}
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeOpacity="0.45"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="14"
                fill="none"
                stroke="#ede8df"
                strokeWidth="1.5"
                initial={{ scale: 0.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2, ease: MOTION_EASE }}
              />
              {[
                "M50 6 L58 36",
                "M88 28 L60 44",
                "M88 72 L58 58",
                "M50 94 L42 64",
                "M12 72 L40 56",
                "M12 28 L42 42",
              ].map((d, i) => (
                <motion.path
                  key={d}
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.15 + i * 0.05,
                    ease: MOTION_EASE,
                  }}
                />
              ))}
            </motion.svg>
          </div>

          {/* Letter-by-letter PIX V CREATIONS wordmark */}
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 font-sans text-xl sm:text-3xl font-medium tracking-[0.26em] text-[#ede8df]">
            {BRAND_LETTERS.map((char, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.4,
                  delay: 0.45 + idx * 0.045,
                  ease: MOTION_EASE,
                }}
                className={char === " " ? "w-2.5 sm:w-3.5" : undefined}
              >
                {char}
              </motion.span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75 }}
            transition={{ duration: 0.45, delay: 1.15 }}
            className="mt-3 text-[10px] uppercase tracking-[0.35em] text-amber-400"
          >
            Point Pedro · Jaffna
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
