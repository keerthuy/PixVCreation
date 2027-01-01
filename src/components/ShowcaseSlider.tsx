"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { SHOWCASE_ITEMS, ShowcaseItem } from "@/data/showcase";
import type { WorkProject } from "@/data/content";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

const AUTO_INTERVAL_MS = 5000;
const TRANSITION_EASE = [0.42, 0, 0.2, 1] as const;

export function ShowcaseSlider({
  projects = [],
}: {
  projects?: WorkProject[];
}) {
  const { prefersReducedMotion } = useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState(0);

  const liveSlides: ShowcaseItem[] = projects
    .filter((p) => p.cover.src !== "/images/wedding-3.jpg")
    .map((p) => ({
      id: `live-${p.id}`,
      title: p.title.toUpperCase(),
      label: `${p.category} · ${p.location}`,
      location: p.location,
      description: p.caption || `${p.category} in ${p.location}`,
      image: p.cover.src,
    }));

  const seenImages = new Set(liveSlides.map((s) => s.image));
  const items: ShowcaseItem[] = [
    ...liveSlides,
    ...SHOWCASE_ITEMS.filter((s) => !seenImages.has(s.image)),
  ];

  const total = items.length;
  const safeIndex = activeIndex % total;
  const activeItem = items[safeIndex];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState === "hidden") return;
      goNext();
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [goNext]);

  return (
    <section
      id="work"
      aria-label="Featured image showcase"
      className="group/stage relative w-full h-screen min-h-[620px] max-h-[960px] overflow-hidden bg-[#0b0b0c] select-none"
    >
      {/* Full-bleed Background Active Photo */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeItem.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.4 : 0.9, ease: TRANSITION_EASE }}
          className="absolute inset-0 z-0"
        >
          <motion.div
            initial={{ scale: 1 }}
            animate={prefersReducedMotion ? { scale: 1 } : { scale: 1.05 }}
            transition={{ duration: 5.5, ease: "linear" }}
            className="w-full h-full"
          >
            <Image
              src={activeItem.image}
              alt={activeItem.title}
              fill
              sizes="100vw"
              quality={100}
              priority={activeIndex === 0}
              className="object-cover object-[50%_20%]"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Soft Gradient — subtle by default, deeper on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0b0b0c]/75 via-[#0b0b0c]/25 to-transparent opacity-0 group-hover/stage:opacity-100 transition-opacity duration-500"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0b0b0c]/55 via-transparent to-transparent"
      />

      {/* Foreground Controls */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragEnd={(_, info) => {
          if (info.offset.x < -50) goNext();
          if (info.offset.x > 50) goPrev();
        }}
        className="relative z-20 h-full mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14 flex items-end justify-between gap-6"
      >
        {/* Bottom-Left: Title & Description revealed on hover */}
        <div className="max-w-md opacity-0 translate-y-3 group-hover/stage:opacity-100 group-hover/stage:translate-y-0 transition-all duration-500">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${activeItem.id}`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: TRANSITION_EASE }}
              className="space-y-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-5 h-px bg-amber-400" aria-hidden="true" />
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#ede8df]/85">
                  {activeItem.label}
                </span>
              </div>

              <h2 className="font-sans font-bold uppercase tracking-[-0.02em] leading-[0.96] text-white text-[clamp(1.75rem,3.5vw,3rem)] line-clamp-2">
                {activeItem.title}
              </h2>

              <p className="text-xs sm:text-sm text-[#d1cdc4] leading-relaxed line-clamp-2">
                {activeItem.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom-Right: Minimal Arrow Navigation + Counter */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#ede8df]/70 mr-1">
            {String(safeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photo"
            className="w-10 h-10 rounded-full border border-white/20 bg-[#0b0b0c]/55 backdrop-blur-md flex items-center justify-center text-white hover:border-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
            data-cursor="pointer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photo"
            className="w-10 h-10 rounded-full border border-white/20 bg-[#0b0b0c]/55 backdrop-blur-md flex items-center justify-center text-white hover:border-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
            data-cursor="pointer"
          >
            →
          </button>
        </div>
      </motion.div>
    </section>
  );
}
