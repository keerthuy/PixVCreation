"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { GSAP_EASE } from "@/lib/motion";
import { useSmoothScroll } from "./SmoothScroll";

const SESSION_KEY = "pixv_preloader_seen";

export function GearIntro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { pause, resume, markPreloaderDone, prefersReducedMotion } =
    useSmoothScroll();

  const [mode, setMode] = useState<"pending" | "full" | "short" | "done">(
    "pending"
  );

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (prefersReducedMotion) {
        setMode("done");
        markPreloaderDone();
        return;
      }
      const seen = sessionStorage.getItem(SESSION_KEY) === "1";
      setMode(seen ? "short" : "full");
    });
    return () => cancelAnimationFrame(id);
  }, [prefersReducedMotion, markPreloaderDone]);

  const finishIntro = useCallback(() => {
    sessionStorage.setItem(SESSION_KEY, "1");
    document.body.style.overflow = "";
    resume();
    setMode("done");
    markPreloaderDone();
  }, [markPreloaderDone, resume]);

  const exitWithWipe = useCallback(() => {
    if (!rootRef.current) {
      finishIntro();
      return;
    }
    gsap.to(rootRef.current, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.75,
      ease: GSAP_EASE.expo,
      onComplete: finishIntro,
    });
  }, [finishIntro]);

  useGSAP(
    () => {
      if (mode !== "full" && mode !== "short") return;
      const root = rootRef.current;
      if (!root) return;

      pause();
      document.body.style.overflow = "hidden";

      if (mode === "short") {
        const tl = gsap.timeline({ onComplete: finishIntro });
        tl.fromTo(
          ".intro-short-brand",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, ease: GSAP_EASE.out }
        ).to(root, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.65,
          delay: 0.45,
          ease: GSAP_EASE.expo,
        });
        return () => {
          tl.kill();
          document.body.style.overflow = "";
        };
      }

      // Full video intro: fade in Skip button after 1.2s
      gsap.fromTo(
        ".intro-skip",
        { opacity: 0, y: 8, pointerEvents: "none" },
        {
          opacity: 1,
          y: 0,
          pointerEvents: "auto",
          duration: 0.4,
          delay: 1.2,
          ease: GSAP_EASE.out,
        }
      );

      // Safety fallback in case video fails to autoplay or end event doesn't fire
      const fallback = setTimeout(() => {
        exitWithWipe();
      }, 15000);

      return () => {
        clearTimeout(fallback);
        document.body.style.overflow = "";
      };
    },
    { scope: rootRef, dependencies: [mode] }
  );

  if (mode === "pending" || mode === "done") return null;

  return (
    <div
      ref={rootRef}
      aria-label="Pix V Creations opening video"
      className="fixed inset-0 z-50 bg-bg flex flex-col items-center justify-center overflow-hidden select-none"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      {mode === "short" ? (
        <div className="intro-short-brand relative z-10 text-center space-y-2 opacity-0 px-6">
          <p className="font-serif text-3xl sm:text-4xl tracking-[0.08em] text-text">
            {SITE_CONFIG.name}
          </p>
          <p className="text-[11px] uppercase tracking-[0.3em] text-accent">
            {SITE_CONFIG.tagline}
          </p>
        </div>
      ) : (
        <>
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={exitWithWipe}
            onError={exitWithWipe}
            className="w-full h-full object-cover"
          >
            <source src="/videos/intro.mp4" type="video/mp4" />
          </video>

          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-bg/30"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={exitWithWipe}
            className="intro-skip opacity-0 pointer-events-none fixed bottom-8 right-6 sm:right-10 z-20 px-4 py-2 border border-line bg-bg/80 backdrop-blur-sm text-[11px] uppercase tracking-[0.22em] text-text hover:border-accent hover:text-accent transition-colors cursor-pointer"
          >
            Skip Intro →
          </button>
        </>
      )}
    </div>
  );
}
