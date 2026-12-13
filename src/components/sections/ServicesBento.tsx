"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { BENTO_SERVICES, BentoServiceItem } from "@/data/content";
import { MOTION_EASE, MOTION_STAGGER } from "@/lib/motion";
import { RevealText } from "@/components/ui/RevealText";
import { LineReveal } from "@/components/ui/Reveal";
import { cn, useMediaQuery } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

function BentoCard({
  item,
  index,
  finePointer,
}: {
  item: (typeof BENTO_SERVICES)[number];
  index: number;
  finePointer: boolean;
}) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const tagAccent =
    index % 2 === 0
      ? "text-amber-300 border-amber-500/30 bg-amber-500/10"
      : "text-accent-rose border-accent-rose/30 bg-accent-rose/10";

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!finePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * MOTION_STAGGER.tight,
        ease: MOTION_EASE,
      }}
      whileHover={finePointer ? { y: -4 } : undefined}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={cn(
        "group relative rounded-2xl border border-white/10 bg-[#141416] p-7 sm:p-8 flex flex-col justify-between gap-8 overflow-hidden transition-colors duration-300 hover:border-amber-500/40",
        item.span
      )}
    >
      {/* Cursor spotlight glow */}
      {finePointer && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(245, 158, 11, 0.14), transparent 70%)`,
          }}
        />
      )}

      {/* Subtle Viewfinder Corner Brackets on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-amber-400/70" />
        <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-amber-400/70" />
        <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-amber-400/70" />
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-amber-400/70" />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-4">
        <span
          className={cn(
            "text-[10px] font-mono uppercase tracking-[0.2em] border px-3 py-1 rounded-full",
            tagAccent
          )}
        >
          {item.tag}
        </span>
        <span className="text-xs font-mono text-[#9a948a] group-hover:text-amber-400 transition-colors">
          0{index + 1}
        </span>
      </div>

      <div className="relative z-10 space-y-2">
        <h3 className="font-sans text-2xl font-medium tracking-[-0.02em] text-[#ede8df] group-hover:text-amber-300 transition-colors">
          {item.title}
        </h3>
        <p className="text-sm leading-relaxed text-[#9a948a]">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export function ServicesBento({
  items = BENTO_SERVICES,
}: {
  items?: BentoServiceItem[];
}) {
  const { prefersReducedMotion } = useSmoothScroll();
  const finePointer = useMediaQuery("(pointer: fine)") && !prefersReducedMotion;

  return (
    <section
      id="services"
      data-bg="#0b0b0c"
      className="relative py-24 sm:py-32 lg:py-36 bg-[#0b0b0c]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <LineReveal className="mb-12 sm:mb-16" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
              Studio Capabilities
            </p>
            <RevealText
              as="h2"
              mode="scrub"
              className="font-sans font-medium tracking-[-0.03em] leading-[1.05] text-[#ede8df] text-[clamp(2.25rem,4.5vw,4rem)]"
            >
              Crafted for Every Frame
            </RevealText>
          </div>
          <p className="text-sm text-[#9a948a] max-w-sm">
            From full-frame portraits and stabilized 4K cinema to aerial drone
            perspectives and digital invitations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {items.map((item, idx) => (
            <BentoCard
              key={item.id}
              item={item}
              index={idx}
              finePointer={finePointer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
