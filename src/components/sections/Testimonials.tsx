"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { TESTIMONIALS_CONTENT } from "@/data/content";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { SplitText } from "@/components/ui/SplitText";
import { LineReveal } from "@/components/ui/Reveal";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const items = TESTIMONIALS_CONTENT.items;
  const current = items[active];

  const prev = () => {
    setDirection(-1);
    setActive((i) => (i - 1 + items.length) % items.length);
  };

  const next = () => {
    setDirection(1);
    setActive((i) => (i + 1) % items.length);
  };

  return (
    <section
      id="testimonials"
      data-bg="#0E0E0E"
      className="py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <LineReveal className="mb-12 sm:mb-16" />

        <div className="max-w-4xl mx-auto text-center space-y-10">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.28em] text-accent">
              {TESTIMONIALS_CONTENT.eyebrow}
            </p>
            <SplitText
              as="h2"
              className="font-serif font-normal text-text text-[clamp(2rem,3.8vw,3.25rem)]"
            >
              {TESTIMONIALS_CONTENT.heading}
            </SplitText>
          </div>

          <div className="min-h-[180px] flex flex-col justify-center overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: direction * 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -30 }}
                transition={{
                  duration: MOTION_DURATION.fast,
                  ease: MOTION_EASE,
                }}
              >
                <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-4xl leading-snug text-text/95">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
                <div className="mt-8 space-y-1">
                  <p className="text-sm font-medium tracking-wider text-text">
                    {current.client}
                  </p>
                  <p className="text-xs uppercase tracking-[0.22em] text-accent">
                    {current.occasion}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-6 pt-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="px-4 py-2 border border-line text-xs uppercase tracking-[0.2em] text-muted hover:text-accent hover:border-accent transition-colors cursor-pointer"
              data-cursor="pointer"
            >
              Prev
            </button>
            <div className="flex items-center gap-2">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setDirection(idx > active ? 1 : -1);
                    setActive(idx);
                  }}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={`h-1.5 transition-all cursor-pointer ${
                    idx === active ? "w-8 bg-accent" : "w-2 bg-line"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="px-4 py-2 border border-line text-xs uppercase tracking-[0.2em] text-muted hover:text-accent hover:border-accent transition-colors cursor-pointer"
              data-cursor="pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
