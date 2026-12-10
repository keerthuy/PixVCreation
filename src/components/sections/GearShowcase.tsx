"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
} from "motion/react";
import {
  GEAR_ITEMS,
  GEAR_MARQUEE_TEXT,
  GEAR_SECTION_CONTENT,
} from "@/data/content";
import { GearVisual } from "@/components/gear/GearVisual";
import { SplitText } from "@/components/ui/SplitText";
import { LineReveal } from "@/components/ui/Reveal";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from "@/lib/motion";
import { cn, useMediaQuery } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

const CYCLE_MS = 3500;

const BOKEH_PARTICLES = [
  { id: "p1", left: "14%", top: "22%", size: 4, dur: 6.5, delay: 0 },
  { id: "p2", left: "82%", top: "28%", size: 6, dur: 8.0, delay: 1.1 },
  { id: "p3", left: "26%", top: "74%", size: 5, dur: 7.2, delay: 0.6 },
  { id: "p4", left: "72%", top: "68%", size: 4, dur: 6.8, delay: 1.8 },
  { id: "p5", left: "48%", top: "18%", size: 3, dur: 5.8, delay: 0.3 },
  { id: "p6", left: "60%", top: "80%", size: 5, dur: 7.6, delay: 1.4 },
];

export function GearShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const { prefersReducedMotion } = useSmoothScroll();
  const finePointer = useMediaQuery("(pointer: fine)") && !prefersReducedMotion;
  const isInView = useInView(sectionRef, { amount: 0.2 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  // Cursor glow & 3D tilt (desktop fine pointer only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const glowX = useSpring(mouseX, MOTION_SPRING.preview);
  const glowY = useSpring(mouseY, MOTION_SPRING.preview);
  const springTiltX = useSpring(tiltX, MOTION_SPRING.magnetic);
  const springTiltY = useSpring(tiltY, MOTION_SPRING.magnetic);

  const isPlaying =
    !prefersReducedMotion && isInView && !isHovered && !userPaused && !tabHidden;

  useEffect(() => {
    const onVisibility = () => {
      setTabHidden(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GEAR_ITEMS.length);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % GEAR_ITEMS.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + GEAR_ITEMS.length) % GEAR_ITEMS.length);
  }, []);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!finePointer || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    mouseX.set(relX);
    mouseY.set(relY);
    const normX = (relX / rect.width - 0.5) * 2;
    const normY = (relY / rect.height - 0.5) * 2;
    tiltY.set(normX * 8);
    tiltX.set(-normY * 8);
  };

  const handleStageLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  // GSAP: Velocity-reactive outlined marquee + desktop scroll pin + number parallax
  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      let loop: gsap.core.Tween | null = null;
      let velSt: ScrollTrigger | null = null;

      if (marqueeTrackRef.current) {
        loop = gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          duration: 34,
          ease: "none",
          repeat: -1,
        });

        velSt = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            if (!loop) return;
            const boost = Math.min(3.2, Math.abs(self.getVelocity()) / 480);
            const dir = self.direction === -1 ? -1 : 1;
            gsap.to(loop, {
              timeScale: dir * (1 + boost),
              duration: 0.35,
              overwrite: true,
            });
          },
        });
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to(".gear-bg-number-parallax", {
          y: -36,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        ScrollTrigger.create({
          trigger: ".gear-pin-container",
          start: "top 12%",
          end: "+=420",
          pin: true,
          pinSpacing: true,
        });
      });

      return () => {
        velSt?.kill();
        loop?.kill();
        mm.revert();
      };
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  const activeGear = GEAR_ITEMS[activeIndex];

  // Reduced-motion static fallback
  if (prefersReducedMotion) {
    return (
      <section
        id="gear"
        data-bg="#0E0E0E"
        className="py-24 sm:py-32 border-t border-line"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.28em] text-accent">
              {GEAR_SECTION_CONTENT.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-text">
              {GEAR_SECTION_CONTENT.heading}
            </h2>
            <p className="text-sm text-muted max-w-xl">
              {GEAR_SECTION_CONTENT.subtext}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {GEAR_ITEMS.map((item) => (
              <div
                key={item.id}
                className="border border-line bg-bg-soft p-5 space-y-4"
              >
                <span className="text-xs font-mono text-accent">
                  {item.number} / {item.role}
                </span>
                <div className="aspect-[4/3] w-full">
                  <GearVisual item={item} animated="none" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-text">{item.name}</h3>
                  <p className="text-xs text-muted mt-1">{item.shortLabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="gear"
      data-bg="#0E0E0E"
      className="relative py-24 sm:py-32 overflow-hidden bg-bg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Outlined Gear Marquee */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden select-none opacity-65"
      >
        <div ref={marqueeTrackRef} className="flex w-max whitespace-nowrap">
          {[0, 1].map((g) => (
            <div key={g} className="flex shrink-0 items-center">
              {[0, 1].map((i) => (
                <span
                  key={`${g}-${i}`}
                  className="font-serif text-[clamp(4rem,10vw,8.5rem)] tracking-[0.12em] uppercase pr-16 text-transparent"
                  style={{
                    WebkitTextStroke: "1px rgba(237, 232, 223, 0.08)",
                  }}
                >
                  {GEAR_MARQUEE_TEXT} &nbsp;·&nbsp;
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <LineReveal className="mb-12 sm:mb-16" />

        <div className="gear-pin-container space-y-10 lg:space-y-12">
          {/* Header + Play/Pause Control */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.28em] text-accent">
                {GEAR_SECTION_CONTENT.eyebrow}
              </p>
              <SplitText
                as="h2"
                className="font-serif font-normal leading-[1.05] text-text text-[clamp(2.25rem,4.5vw,4.25rem)]"
              >
                {GEAR_SECTION_CONTENT.heading}
              </SplitText>
            </div>

            <div className="flex items-center gap-4">
              <p className="hidden md:block text-xs text-muted max-w-xs">
                {GEAR_SECTION_CONTENT.subtext}
              </p>
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Play gear showcase" : "Pause gear showcase"}
                className="px-4 py-2 border border-line bg-bg-soft/80 text-[11px] font-mono uppercase tracking-[0.2em] text-text hover:border-accent hover:text-accent transition-colors cursor-pointer shrink-0"
                data-cursor="pointer"
              >
                {userPaused ? "Play ▶" : "Pause ❚❚"}
              </button>
            </div>
          </div>

          {/* Main Showcase Stage + Index */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Center Stage */}
            <div
              ref={stageRef}
              onMouseMove={handleStageMove}
              onMouseLeave={handleStageLeave}
              className="lg:col-span-8 relative border border-line bg-bg-soft/75 backdrop-blur-sm min-h-[380px] sm:min-h-[460px] flex flex-col justify-between p-6 sm:p-10 overflow-hidden"
            >
              {/* Breathing Central Accent Aura */}
              <motion.div
                aria-hidden="true"
                animate={
                  isPlaying
                    ? { scale: [1, 1.16, 1], opacity: [0.14, 0.26, 0.14] }
                    : { scale: 1, opacity: 0.14 }
                }
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-accent/20 blur-3xl"
              />

              {/* Floating Dust / Bokeh Particles (Desktop) */}
              {finePointer &&
                BOKEH_PARTICLES.map((p) => (
                  <motion.span
                    key={p.id}
                    aria-hidden="true"
                    style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
                    animate={
                      isPlaying
                        ? { y: [0, -18, 0], opacity: [0.15, 0.55, 0.15] }
                        : { opacity: 0.2 }
                    }
                    transition={{
                      duration: p.dur,
                      delay: p.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute rounded-full bg-accent/60"
                  />
                ))}

              {/* Cursor-following soft accent glow (desktop) */}
              {finePointer && (
                <motion.div
                  aria-hidden="true"
                  style={{
                    x: glowX,
                    y: glowY,
                    translateX: "-50%",
                    translateY: "-50%",
                  }}
                  className="pointer-events-none absolute top-0 left-0 w-72 h-72 rounded-full bg-accent/12 blur-3xl"
                />
              )}

              {/* Anamorphic Light-Leak Streak on Transition */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`leak-${activeGear.id}`}
                  aria-hidden="true"
                  initial={{ x: "-110%", opacity: 0.55 }}
                  animate={{ x: "150%", opacity: 0 }}
                  transition={{ duration: 0.95, ease: MOTION_EASE }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-accent/15 to-transparent skew-x-12"
                />
              </AnimatePresence>

              {/* Viewfinder Top HUD */}
              <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-xs font-mono tracking-[0.22em] text-muted">
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "w-2 h-2 rounded-full",
                      isPlaying ? "bg-red-500 animate-pulse" : "bg-muted"
                    )}
                  />
                  <span className="text-text">
                    {isPlaying ? "LIVE KIT" : "PAUSED"}
                  </span>
                  <span className="text-line">·</span>
                  <span>AF-LOCK</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`hud-${activeGear.id}`}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                    className="text-accent px-2 py-0.5 border border-accent/35 bg-accent/10"
                  >
                    {activeGear.hudValue}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Oversized Background Gear Number */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`num-${activeGear.id}`}
                  aria-hidden="true"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: MOTION_EASE }}
                  className="gear-bg-number-parallax pointer-events-none absolute right-6 bottom-12 font-serif text-[7rem] sm:text-[10rem] leading-none text-transparent select-none"
                  style={{ WebkitTextStroke: "1px rgba(201, 166, 107, 0.16)" }}
                >
                  {activeGear.number}
                </motion.div>
              </AnimatePresence>

              {/* Center Stage: Snapping Focus Brackets + Rotating HUD + Iris-Wiped Gear */}
              <div className="relative z-10 flex-1 flex items-center justify-center py-6">
                {/* Snapping Autofocus Corner Brackets */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`brackets-${activeGear.id}`}
                    aria-hidden="true"
                    initial={{ scale: 1.18, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.92, opacity: 0 }}
                    transition={{ duration: 0.45, ease: MOTION_EASE }}
                    className="pointer-events-none absolute w-72 h-48 sm:w-96 sm:h-60"
                  >
                    <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-accent/70" />
                    <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-accent/70" />
                    <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-accent/70" />
                    <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-accent/70" />
                  </motion.div>
                </AnimatePresence>

                {/* Rotating HUD reticle */}
                <motion.svg
                  viewBox="0 0 260 260"
                  aria-hidden="true"
                  animate={isPlaying ? { rotate: 360 } : undefined}
                  transition={{
                    duration: 24,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="pointer-events-none absolute w-56 h-56 sm:w-72 sm:h-72 text-accent/20"
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="120"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="6 10"
                  />
                  <circle
                    cx="130"
                    cy="130"
                    r="96"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.75"
                    strokeDasharray="24 18"
                  />
                </motion.svg>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeGear.id}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -50) goNext();
                      if (info.offset.x > 50) goPrev();
                    }}
                    style={
                      finePointer
                        ? {
                            rotateX: springTiltX,
                            rotateY: springTiltY,
                            transformPerspective: 900,
                          }
                        : undefined
                    }
                    initial={{
                      opacity: 0,
                      scale: 0.88,
                      rotate: -3,
                      clipPath: "circle(0% at 50% 50%)",
                      filter: "blur(8px)",
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      rotate: 0,
                      clipPath: "circle(75% at 50% 50%)",
                      filter: "blur(0px)",
                    }}
                    exit={{
                      opacity: 0,
                      scale: 1.06,
                      rotate: 2,
                      clipPath: "circle(0% at 50% 50%)",
                      filter: "blur(6px)",
                    }}
                    transition={{
                      duration: MOTION_DURATION.base,
                      ease: MOTION_EASE,
                    }}
                    className="relative w-64 h-44 sm:w-80 sm:h-56 drop-shadow-[0_0_28px_rgba(201,166,107,0.24)] cursor-grab active:cursor-grabbing lg:cursor-default"
                  >
                    <GearVisual item={activeGear} animated="motion" />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Active Gear Title + Focus-Scale Ruler */}
              <div className="relative z-10 space-y-4 border-t border-line pt-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`meta-${activeGear.id}`}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 12 }}
                      transition={{ duration: 0.35, ease: MOTION_EASE }}
                    >
                      <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-accent">
                        {activeGear.number} · {activeGear.role}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl text-text mt-0.5">
                        {activeGear.name}
                      </h3>
                    </motion.div>
                  </AnimatePresence>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">
                    {activeGear.shortLabel}
                  </p>
                </div>

                {/* Optical Focus-Scale Ruler */}
                <div
                  aria-hidden="true"
                  className="relative h-4 flex items-center justify-between px-1"
                >
                  {Array.from({ length: 21 }).map((_, tickIdx) => (
                    <span
                      key={tickIdx}
                      className={cn(
                        "w-px bg-line",
                        tickIdx % 5 === 0 ? "h-3 bg-muted/60" : "h-1.5"
                      )}
                    />
                  ))}
                  <motion.span
                    animate={{
                      left: `${(activeIndex / (GEAR_ITEMS.length - 1)) * 100}%`,
                    }}
                    transition={MOTION_SPRING.layout}
                    className="absolute top-0 -translate-x-1/2 w-0.5 h-4 bg-accent shadow-[0_0_8px_rgba(201,166,107,0.9)]"
                  />
                </div>
              </div>
            </div>

            {/* Interactive Gear Index */}
            <div
              role="tablist"
              aria-label="Studio equipment list"
              className="lg:col-span-4 flex flex-col border-t border-line"
            >
              {GEAR_ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                        e.preventDefault();
                        goNext();
                      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                        e.preventDefault();
                        goPrev();
                      }
                    }}
                    className={cn(
                      "group relative text-left px-3 py-4 sm:py-5 border-b border-line transition-colors cursor-pointer focus:outline-none",
                      isActive ? "text-text" : "text-muted hover:text-text"
                    )}
                    data-cursor="pointer"
                  >
                    {/* Active background pill */}
                    {isActive && (
                      <motion.span
                        layoutId="gear-active-bg"
                        transition={MOTION_SPRING.layout}
                        aria-hidden="true"
                        className="absolute inset-0 bg-accent/[0.06] -z-0"
                      />
                    )}

                    {/* Active progress line */}
                    {isActive && (
                      <motion.span
                        key={`prog-${item.id}-${isPlaying ? "play" : "pause"}`}
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPlaying ? 1 : 0.35 }}
                        transition={{
                          duration: isPlaying ? CYCLE_MS / 1000 : 0.3,
                          ease: "linear",
                        }}
                        className="absolute bottom-0 left-0 right-0 h-px bg-accent origin-left"
                      />
                    )}

                    <div className="relative z-10 flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={cn(
                            "text-xs font-mono tracking-[0.2em]",
                            isActive ? "text-accent" : "text-muted"
                          )}
                        >
                          {item.number}
                        </span>
                        <span className="font-serif text-xl sm:text-2xl">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted shrink-0">
                        {item.role}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
