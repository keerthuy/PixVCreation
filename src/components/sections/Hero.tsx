"use client";

import React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { GEAR_ITEMS, HERO_CONTENT, SITE_CONFIG } from "@/data/content";
import { MOTION_EASE } from "@/lib/motion";
import { GlowBackground } from "@/components/ui/GlowBackground";
import { RevealText } from "@/components/ui/RevealText";
import { Button } from "@/components/ui/Button";
import { GearVisual } from "@/components/gear/GearVisual";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

export function Hero({
  content = HERO_CONTENT,
}: {
  content?: typeof HERO_CONTENT;
}) {
  const { scrollTo, preloaderDone, prefersReducedMotion } = useSmoothScroll();

  const mainBody = GEAR_ITEMS[0]; // Sony A7 IV
  const surroundingGear = GEAR_ITEMS.slice(1); // Lens, Zoom, Gimbal, Drone

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-[#0b0b0c] pt-20 pb-14 sm:pt-24 sm:pb-16"
    >
      <GlowBackground variant="hero" />

      {/* Rotating Subtle Lens Ring + Floating Golden Bokeh Particles */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <motion.svg
            viewBox="0 0 400 400"
            animate={{ rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,42rem)] h-[min(92vw,42rem)] text-amber-400/12"
          >
            <circle
              cx="200"
              cy="200"
              r="188"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="6 14"
            />
            <circle
              cx="200"
              cy="200"
              r="152"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="24 18"
            />
          </motion.svg>

          {[
            { left: "12%", top: "24%", size: 4, dur: 7, delay: 0 },
            { left: "24%", top: "68%", size: 3, dur: 8.5, delay: 0.8 },
            { left: "38%", top: "18%", size: 5, dur: 9, delay: 0.4 },
            { left: "64%", top: "22%", size: 4, dur: 7.5, delay: 1.2 },
            { left: "78%", top: "64%", size: 5, dur: 8, delay: 0.6 },
            { left: "86%", top: "32%", size: 3, dur: 6.5, delay: 1.5 },
            { left: "52%", top: "78%", size: 4, dur: 9.5, delay: 0.2 },
            { left: "16%", top: "46%", size: 3, dur: 7.8, delay: 1.0 },
          ].map((p, idx) => (
            <motion.span
              key={idx}
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={{
                y: [0, -24, 0],
                opacity: [0.15, 0.6, 0.15],
              }}
              transition={{
                duration: p.dur,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute rounded-full bg-amber-300/60 shadow-[0_0_8px_rgba(245,158,11,0.6)]"
            />
          ))}
        </div>
      )}

      {/* Left & Right Viewfinder Ruler / Crosshair HUD (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex fixed-inset-x-0 absolute inset-y-24 left-6 z-10 flex-col justify-between text-amber-400/25"
      >
        <div className="w-4 h-4 border-t border-l border-amber-400/35" />
        <div className="flex flex-col gap-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <span
              key={i}
              className={`h-px bg-amber-400/30 ${i === 3 ? "w-5" : "w-2.5"}`}
            />
          ))}
        </div>
        <div className="w-4 h-4 border-b border-l border-amber-400/35" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex absolute inset-y-24 right-6 z-10 flex-col items-end justify-between text-amber-400/25"
      >
        <div className="w-4 h-4 border-t border-r border-amber-400/35" />
        <div className="flex flex-col items-end gap-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <span
              key={i}
              className={`h-px bg-amber-400/30 ${i === 3 ? "w-5" : "w-2.5"}`}
            />
          ))}
        </div>
        <div className="w-4 h-4 border-b border-r border-amber-400/35" />
      </div>

      <Image
        src="/images/pixv-logo-brand.png"
        alt=""
        width={378}
        height={413}
        loading="eager"
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[min(88vw,34rem)] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.1] select-none"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 flex flex-col items-center text-center">
        {/* Classical Serif Headline from Supabase hero.headline (fallback: PIX V CREATIONS) */}
        <RevealText
          as="h1"
          mode="mount"
          ready={preloaderDone}
          className="font-serif font-normal uppercase tracking-[0.06em] leading-[0.95] text-[#fff6e5] drop-shadow-[0_4px_24px_rgba(245,158,11,0.18)] text-[clamp(2.85rem,7.5vw,6.5rem)] max-w-5xl"
        >
          {content.headline || SITE_CONFIG.name}
        </RevealText>

        {/* Wide-tracked Tagline from Supabase hero.subheadline */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.7, delay: 0.35, ease: MOTION_EASE }}
          className="mt-4 text-xs sm:text-sm uppercase tracking-[0.38em] text-[#f3cfa4]"
        >
          {content.subline || "Your Story Our Vision"}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.7, delay: 0.48, ease: MOTION_EASE }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#contact");
            }}
            variant="ghost"
            size="lg"
            className="rounded-full bg-amber-500/25 backdrop-blur-xl border border-amber-400/50 text-amber-100 shadow-[0_8px_32px_rgba(245,158,11,0.28)] hover:bg-amber-500/40 hover:text-white"
          >
            Book a shoot
          </Button>
          <Button
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#work");
            }}
            variant="ghost"
            size="lg"
            className="rounded-full bg-white/[0.06] backdrop-blur-xl border border-white/20 text-[#ede8df] shadow-[0_8px_32px_rgba(0,0,0,0.45)] hover:bg-white/[0.12] hover:border-amber-400/50 hover:text-white"
          >
            Explore Portfolio
          </Button>
        </motion.div>

        {/* Centered Sony A7 IV with glowing lines out to floating gear nodes */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          transition={{ duration: 0.9, delay: 0.6, ease: MOTION_EASE }}
          className="relative mt-14 sm:mt-16 w-full max-w-3xl"
        >
          {/* Thin glowing connector lines (desktop) */}
          <svg
            viewBox="0 0 800 260"
            className="hidden md:block pointer-events-none absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="gearLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(245,158,11,0.08)" />
                <stop offset="50%" stopColor="rgba(245,158,11,0.55)" />
                <stop offset="100%" stopColor="rgba(245,158,11,0.08)" />
              </linearGradient>
            </defs>
            <path
              d="M400 130 Q250 75 135 55"
              fill="none"
              stroke="url(#gearLine)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <path
              d="M400 130 Q250 185 135 205"
              fill="none"
              stroke="url(#gearLine)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <path
              d="M400 130 Q550 75 665 55"
              fill="none"
              stroke="url(#gearLine)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <path
              d="M400 130 Q550 185 665 205"
              fill="none"
              stroke="url(#gearLine)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          </svg>

          <div className="relative grid grid-cols-2 md:grid-cols-3 gap-4 items-center py-4">
            {/* Left Floating Nodes */}
            <div className="space-y-4 md:space-y-12 order-2 md:order-1">
              {surroundingGear.slice(0, 2).map((item, idx) => (
                <motion.div
                  key={item.id}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, idx % 2 === 0 ? -5 : 5, 0] }
                  }
                  transition={{
                    duration: 4 + idx,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mx-auto max-w-[200px] rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-3 flex items-center gap-3 text-left shadow-[0_0_24px_rgba(245,158,11,0.06)]"
                >
                  <div className="w-12 h-10 shrink-0">
                    <GearVisual item={item} animated="none" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                      {item.role}
                    </p>
                    <p className="text-xs font-medium text-[#ede8df] truncate">
                      {item.name}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Center Camera Visual (Sony A7 IV) */}
            <div className="col-span-2 md:col-span-1 order-1 md:order-2 flex flex-col items-center">
              <div className="relative rounded-3xl border border-amber-500/25 bg-[#121215]/90 p-5 w-56 sm:w-64 shadow-[0_0_60px_rgba(245,158,11,0.16)]">
                <div className="aspect-[4/3] w-full">
                  <GearVisual item={mainBody} animated="motion" />
                </div>
                <p className="mt-2 text-[10px] font-mono uppercase tracking-[0.22em] text-amber-300">
                  {mainBody.name} · {mainBody.role}
                </p>
              </div>
            </div>

            {/* Right Floating Nodes */}
            <div className="space-y-4 md:space-y-12 order-3">
              {surroundingGear.slice(2, 4).map((item, idx) => (
                <motion.div
                  key={item.id}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, idx % 2 === 0 ? 5 : -5, 0] }
                  }
                  transition={{
                    duration: 4.5 + idx,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mx-auto max-w-[200px] rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-3 flex items-center gap-3 text-left shadow-[0_0_24px_rgba(245,158,11,0.06)]"
                >
                  <div className="w-12 h-10 shrink-0">
                    <GearVisual item={item} animated="none" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-amber-400">
                      {item.role}
                    </p>
                    <p className="text-xs font-medium text-[#ede8df] truncate">
                      {item.name}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
