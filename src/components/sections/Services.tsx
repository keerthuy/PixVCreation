"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { SERVICES_CONTENT } from "@/data/content";
import { MOTION_EASE, MOTION_SPRING } from "@/lib/motion";
import { useMediaQuery } from "@/lib/utils";
import { SplitText } from "@/components/ui/SplitText";
import { LineReveal } from "@/components/ui/Reveal";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { prefersReducedMotion } = useSmoothScroll();
  const finePointer = useMediaQuery("(pointer: fine)") && !prefersReducedMotion;

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, MOTION_SPRING.preview);
  const springY = useSpring(cursorY, MOTION_SPRING.preview);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!finePointer) return;
    cursorX.set(e.clientX + 28);
    cursorY.set(e.clientY - 140);
  };

  const activeService =
    hoveredIndex !== null ? SERVICES_CONTENT.items[hoveredIndex] : null;

  return (
    <section
      id="services"
      data-bg="#0E0E0E"
      className="relative py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <LineReveal className="mb-12 sm:mb-16" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.28em] text-accent">
              {SERVICES_CONTENT.eyebrow}
            </p>
            <SplitText
              as="h2"
              className="font-serif font-normal leading-[1.05] text-text text-[clamp(2.25rem,4.5vw,4.25rem)]"
            >
              {SERVICES_CONTENT.heading}
            </SplitText>
          </div>
          <p className="gsap-fade-up text-sm text-muted max-w-sm">
            From full-day Tamil wedding coverage and heirloom albums to graphic
            design and WhatsApp-ready digital invitations.
          </p>
        </div>

        {/* Numbered Editorial List */}
        <div
          className="relative border-t border-line"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {SERVICES_CONTENT.items.map((service, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <div
                key={service.number}
                onMouseEnter={() => setHoveredIndex(idx)}
                className="group relative border-b border-line py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-8"
              >
                {/* Expanding accent underline */}
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: MOTION_EASE }}
                  className="absolute bottom-0 left-0 right-0 h-px bg-accent origin-left pointer-events-none"
                />

                <motion.div
                  animate={{ x: isHovered ? 10 : 0 }}
                  transition={{ duration: 0.35, ease: MOTION_EASE }}
                  className="flex items-baseline gap-6 sm:gap-10"
                >
                  <span className="text-xs font-mono tracking-[0.22em] text-accent">
                    {service.number}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-text group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                </motion.div>

                <p className="text-sm text-muted sm:text-right max-w-md pl-10 sm:pl-0">
                  {service.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cursor-following spring preview image (desktop only) */}
      <AnimatePresence>
        {finePointer && activeService && (
          <motion.div
            key="service-preview"
            style={{ x: springX, y: springY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            className="hidden lg:block pointer-events-none fixed top-0 left-0 z-30 w-60 aspect-[4/5] border border-accent/40 bg-bg-soft shadow-2xl overflow-hidden"
            aria-hidden="true"
          >
            <Image
              src={activeService.preview.src}
              alt={activeService.preview.alt}
              width={activeService.preview.width}
              height={activeService.preview.height}
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
