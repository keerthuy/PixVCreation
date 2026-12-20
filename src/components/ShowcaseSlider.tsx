"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { SHOWCASE_ITEMS } from "@/data/showcase";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

const AUTO_INTERVAL_MS = 5000;
const TRANSITION_EASE = [0.42, 0, 0.2, 1] as const;

export function ShowcaseSlider() {
  const { prefersReducedMotion } = useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState(0);

  const total = SHOWCASE_ITEMS.length;
  const activeItem = SHOWCASE_ITEMS[activeIndex];

  // Next 5 items in circular order for the right-hand card strip
  const upcomingItems = Array.from({ length: total - 1 }, (_, i) => {
    const idx = (activeIndex + 1 + i) % total;
    return { item: SHOWCASE_ITEMS[idx], idx };
  });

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
      aria-label="Featured image showcase"
      className="relative w-full h-screen min-h-[620px] max-h-[960px] overflow-hidden bg-[#0b0b0c] select-none"
    >
      {/* Full-bleed Background Active Photo */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeItem.id}
          layoutId={prefersReducedMotion ? undefined : `showcase-card-${activeItem.id}`}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.4 : 0.9, ease: TRANSITION_EASE }}
          className="absolute inset-0 z-0"
        >
          <motion.div
            initial={{ scale: 1 }}
            animate={prefersReducedMotion ? { scale: 1 } : { scale: 1.07 }}
            transition={{ duration: 5.5, ease: "linear" }}
            className="w-full h-full"
          >
            <Image
              src={activeItem.image}
              alt={activeItem.title}
              fill
              sizes="100vw"
              quality={95}
              priority={activeIndex === 0}
              className="object-cover object-top"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Soft Left & Bottom Dark Gradients for Text Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0b0b0c]/90 via-[#0b0b0c]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0b0b0c]/85 via-transparent to-[#0b0b0c]/25"
      />

      {/* Foreground Content: Left Text + Right/Bottom Card Strip */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragEnd={(_, info) => {
          if (info.offset.x < -50) goNext();
          if (info.offset.x > 50) goPrev();
        }}
        className="relative z-20 h-full mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 flex flex-col justify-end lg:flex-row lg:items-end lg:justify-between gap-8"
      >
        {/* Left: Label, Condensed Uppercase Title, Description */}
        <div className="max-w-lg lg:mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${activeItem.id}`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: TRANSITION_EASE }}
              className="space-y-4"
            >
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05, ease: TRANSITION_EASE }}
                className="flex items-center gap-3"
              >
                <span className="w-6 h-px bg-amber-400" aria-hidden="true" />
                <span className="text-xs uppercase tracking-[0.24em] text-[#ede8df]/85">
                  {activeItem.label}
                </span>
              </motion.div>

              <motion.h2
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: TRANSITION_EASE }}
                className="font-sans font-bold uppercase tracking-[-0.02em] leading-[0.94] text-white text-[clamp(2.5rem,5.5vw,4.75rem)] line-clamp-2"
              >
                {activeItem.title}
              </motion.h2>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16, ease: TRANSITION_EASE }}
                className="text-sm sm:text-base text-[#d1cdc4] leading-relaxed line-clamp-2 max-w-md"
              >
                {activeItem.description}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right / Bottom: Horizontal Row of Portrait Cards */}
        <div className="w-full lg:w-[54%] lg:-mr-12 overflow-hidden">
          <div className="flex items-end gap-3 sm:gap-4">
            {upcomingItems.map(({ item, idx }) => (
              <motion.button
                key={item.id}
                layout
                layoutId={prefersReducedMotion ? undefined : `showcase-card-${item.id}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${item.title}`}
                transition={{ duration: 0.9, ease: TRANSITION_EASE }}
                className="relative shrink-0 w-24 h-36 sm:w-32 sm:h-48 lg:w-40 lg:h-56 rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.65)] border border-white/15 cursor-pointer group text-left"
                data-cursor="view"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 128px, 160px"
                  quality={90}
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/85 via-transparent to-transparent"
                />
                <span className="absolute bottom-2.5 left-2.5 right-2.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-white leading-tight line-clamp-2">
                  {item.title}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
