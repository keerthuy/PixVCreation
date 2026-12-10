"use client";

import React from "react";
import { motion } from "motion/react";
import { PACKAGES, SITE_CONFIG } from "@/data/content";
import { MOTION_EASE, MOTION_STAGGER } from "@/lib/motion";
import { cn, getWhatsAppUrl } from "@/lib/utils";
import { RevealText } from "@/components/ui/RevealText";

export function Packages() {
  return (
    <section
      id="packages"
      className="py-24 sm:py-32 bg-[#0b0b0c] border-t border-white/10"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
            Packages
          </p>
          <RevealText
            as="h2"
            mode="scrub"
            className="font-sans font-medium tracking-[-0.03em] text-[#ede8df] text-[clamp(2.1rem,4.2vw,3.75rem)]"
          >
            Tailored Coverage for Every Story
          </RevealText>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-center">
          {PACKAGES.map((pkg, idx) => {
            const waUrl = getWhatsAppUrl(
              SITE_CONFIG.phoneDigits,
              `Vanakkam Pix V Creations! I'm interested in the ${pkg.name} package.`
            );

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.7,
                  delay: idx * MOTION_STAGGER.base,
                  ease: MOTION_EASE,
                }}
                className={cn(
                  "relative rounded-3xl p-8 flex flex-col justify-between gap-8 border",
                  pkg.featured
                    ? "bg-[#141416] border-amber-500/50 lg:scale-[1.05] shadow-[0_0_70px_rgba(245,158,11,0.18)] z-10"
                    : "bg-[#111113] border-white/10"
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-sans text-xl font-medium text-[#ede8df]">
                      {pkg.name}
                    </h3>
                    {pkg.featured && (
                      <span className="rounded-full bg-amber-500/15 border border-amber-400/40 px-3 py-0.5 text-[10px] font-mono uppercase tracking-wider text-amber-300">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-amber-400">
                    {pkg.price}
                  </p>
                  <p className="text-sm text-[#9a948a]">{pkg.subtitle}</p>

                  <ul className="pt-4 border-t border-white/10 space-y-3 text-sm text-[#ede8df]/85">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "block w-full text-center rounded-full py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors",
                    pkg.featured
                      ? "bg-amber-500 hover:bg-amber-400 text-[#0b0b0c]"
                      : "border border-white/15 hover:border-amber-400 text-[#ede8df]"
                  )}
                  data-cursor="pointer"
                >
                  Book {pkg.name}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
