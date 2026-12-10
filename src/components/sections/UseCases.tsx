"use client";

import React from "react";
import { motion } from "motion/react";
import { USE_CASES } from "@/data/content";
import { MOTION_EASE, MOTION_STAGGER } from "@/lib/motion";
import { RevealText } from "@/components/ui/RevealText";

export function UseCases() {
  return (
    <section className="py-24 sm:py-32 bg-[#0b0b0c] border-t border-white/10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 space-y-3">
          <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
            Across Jaffna &amp; Sri Lanka
          </p>
          <RevealText
            as="h2"
            mode="scrub"
            className="font-sans font-medium tracking-[-0.03em] text-[#ede8df] text-[clamp(2.1rem,4.2vw,3.75rem)]"
          >
            Stories We Capture Everywhere
          </RevealText>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {USE_CASES.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: idx * MOTION_STAGGER.base,
                ease: MOTION_EASE,
              }}
              className="rounded-2xl border border-white/10 bg-[#141416] p-6 space-y-4"
            >
              {/* Bouncing Location Pin */}
              <div className="flex items-center gap-2 text-amber-400">
                <motion.svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="w-4 h-4 shrink-0"
                  initial={{ y: -14, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 16,
                    delay: 0.15 + idx * MOTION_STAGGER.base,
                  }}
                >
                  <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
                  <circle cx="12" cy="11" r="2" />
                </motion.svg>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em]">
                  {col.location}
                </span>
              </div>

              <h3 className="font-sans text-2xl font-medium text-[#ede8df]">
                {col.title}
              </h3>
              <p className="text-sm text-[#9a948a] leading-relaxed">
                {col.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
