"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { SHOWCASE_SLIDES } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_EASE } from "@/lib/motion";
import { GlowBackground } from "@/components/ui/GlowBackground";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

export function ShowcaseCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();
  const isInView = useInView(sectionRef, { amount: 0.25 });
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;
    const timer = setInterval(() => {
      if (document.visibilityState === "hidden") return;
      setActive((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isInView]);

  useGSAP(
    () => {
      if (prefersReducedMotion || !cardRef.current || !sectionRef.current) return;

      gsap.fromTo(
        cardRef.current,
        { scale: 0.9, y: 30 },
        {
          scale: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "top 25%",
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  const slide = SHOWCASE_SLIDES[active];

  return (
    <section
      ref={sectionRef}
      aria-label="Featured studio reel and photography"
      className="relative py-20 sm:py-28 bg-[#0b0b0c] overflow-hidden"
    >
      <GlowBackground variant="section" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div
          ref={cardRef}
          className="rounded-3xl border border-white/12 bg-[#141416] p-3 sm:p-4 shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
        >
          {/* Floating Window Top Bar */}
          <div className="flex items-center justify-between px-3 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="ml-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#9a948a]">
                {slide.category}
              </span>
            </div>
            <span className="text-xs font-medium text-[#ede8df]">
              {slide.title}
            </span>
          </div>

          {/* Media Stage */}
          <div className="relative mt-3 aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#0b0b0c]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: MOTION_EASE }}
                className="absolute inset-0"
              >
                {slide.type === "video" ? (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none"
                    poster={slide.poster}
                    className="w-full h-full object-cover"
                  >
                    <source src={slide.src} type="video/mp4" />
                  </video>
                ) : (
                  <Image
                    src={slide.src}
                    alt={slide.title}
                    fill
                    sizes="(max-width: 1200px) 100vw, 1200px"
                    quality={95}
                    className="object-cover object-top"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Switcher */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-2">
            <div className="flex items-center gap-2">
              {SHOWCASE_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`View ${s.title}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === active
                      ? "w-8 bg-amber-400"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActive(
                    (i) => (i - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length
                  )
                }
                className="px-3 py-1 rounded-full border border-white/12 text-xs text-[#ede8df] hover:border-amber-400 cursor-pointer"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setActive((i) => (i + 1) % SHOWCASE_SLIDES.length)
                }
                className="px-3 py-1 rounded-full border border-white/12 text-xs text-[#ede8df] hover:border-amber-400 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
