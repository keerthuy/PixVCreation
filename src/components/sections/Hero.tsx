"use client";

import React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { GEAR_ITEMS, HERO_CONTENT } from "@/data/content";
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

      <Image
        src="/images/pixv-logo-brand.png"
        alt=""
        width={378}
        height={413}
        loading="eager"
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[min(88vw,34rem)] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.1] select-none"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 flex flex-col items-center text-center">
        {/* Eyebrow Pill */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.65, ease: MOTION_EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-accent-rose/20 bg-white/[0.04] px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-accent-rose mb-7"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-rose animate-pulse" />
          <span>{content.subline}</span>
        </motion.div>

        {/* Word-by-word Blur + Slide Headline */}
        <RevealText
          as="h1"
          mode="mount"
          ready={preloaderDone}
          className="font-sans font-medium tracking-[-0.04em] leading-[0.98] text-[#ede8df] text-[clamp(2.85rem,7.2vw,6.25rem)] max-w-4xl"
        >
          {content.headline}
        </RevealText>

        {/* Subtext */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.7, delay: 0.35, ease: MOTION_EASE }}
          className="mt-6 text-sm sm:text-base text-[#9a948a] max-w-xl leading-relaxed"
        >
          Cinematic weddings, family milestones, and commercial visual stories
          crafted in Point Pedro, Jaffna.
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
            variant="primary"
            size="lg"
            className="rounded-full"
          >
            Book a shoot
          </Button>
          <Button
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#work");
            }}
            variant="outline"
            size="lg"
            className="rounded-full"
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
