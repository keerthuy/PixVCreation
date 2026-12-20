"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { SITE_CONFIG } from "@/data/content";
import { MOTION_EASE, MOTION_SPRING } from "@/lib/motion";
import { cn, getWhatsAppUrl } from "@/lib/utils";
import { RevealText } from "@/components/ui/RevealText";

interface MoodPreset {
  id: string;
  label: string;
  kelvin: string;
  aperture: string;
  description: string;
  filterClass: string;
  glowColor: string;
  previewImage: string;
}

const MOOD_PRESETS: MoodPreset[] = [
  {
    id: "golden-hour",
    label: "Golden Hour",
    kelvin: "5600K · WARM",
    aperture: "f/1.4",
    description: "Sun-drenched amber skin tones and soft coastal rim light.",
    filterClass: "sepia-[0.18] saturate-[1.2] contrast-[1.05] brightness-[1.02]",
    glowColor: "bg-amber-500/25",
    previewImage: "/images/puberty-4.jpg",
  },
  {
    id: "twilight-cinema",
    label: "Twilight Cinema",
    kelvin: "4300K · MOODY",
    aperture: "f/1.4",
    description: "Deep shadows, rich highlights, and dramatic evening bokeh.",
    filterClass: "contrast-[1.16] saturate-[1.05] brightness-[0.94]",
    glowColor: "bg-orange-500/25",
    previewImage: "/images/model-2.jpg",
  },
  {
    id: "classic-editorial",
    label: "Classic Editorial",
    kelvin: "5200K · TRUE",
    aperture: "f/2.8",
    description: "Clean, timeless color accuracy built for heirloom prints.",
    filterClass: "contrast-[1.06] saturate-[0.95] brightness-[1.0]",
    glowColor: "bg-amber-300/20",
    previewImage: "/images/wedding-2.jpg",
  },
  {
    id: "vibrant-festival",
    label: "Vibrant Festival",
    kelvin: "5800K · VIVID",
    aperture: "f/2.8",
    description: "Lively temple colors, crisp detail, and celebratory energy.",
    filterClass: "saturate-[1.3] contrast-[1.08] brightness-[1.02]",
    glowColor: "bg-amber-600/25",
    previewImage: "/images/temple-1.jpg",
  },
];

export function InteractiveMoodBoard() {
  const [activeId, setActiveId] = useState(MOOD_PRESETS[0].id);
  const activeMood =
    MOOD_PRESETS.find((m) => m.id === activeId) ?? MOOD_PRESETS[0];

  const whatsappUrl = getWhatsAppUrl(
    SITE_CONFIG.phoneDigits,
    `Vanakkam Pix V Creations! I really like the "${activeMood.label}" visual mood and would love to book a shoot.`
  );

  return (
    <section
      id="mood-studio"
      className="relative py-24 sm:py-32 bg-[#0b0b0c] border-t border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Interactive Mood Controls */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
              Interactive Lookbook
            </p>
            <RevealText
              as="h2"
              mode="scrub"
              className="font-sans font-medium tracking-[-0.03em] text-[#ede8df] text-[clamp(2rem,4vw,3.4rem)]"
            >
              Choose Your Visual Mood
            </RevealText>
            <p className="text-sm text-[#9a948a] leading-relaxed">
              Preview the color &amp; lighting direction for your session, then
              send your preferred look straight to us on WhatsApp.
            </p>

            {/* Mood Selector Pills */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {MOOD_PRESETS.map((mood) => {
                const isSelected = mood.id === activeMood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() => setActiveId(mood.id)}
                    className={cn(
                      "relative rounded-2xl border p-4 text-left transition-colors cursor-pointer",
                      isSelected
                        ? "border-amber-400 text-[#ede8df]"
                        : "border-white/10 bg-[#141416] text-[#9a948a] hover:border-white/25 hover:text-[#ede8df]"
                    )}
                    data-cursor="pointer"
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="mood-active-bg"
                        transition={MOTION_SPRING.layout}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl bg-amber-500/12 -z-0"
                      />
                    )}
                    <div className="relative z-10 space-y-1">
                      <p className="text-sm font-medium">{mood.label}</p>
                      <p className="text-[10px] font-mono tracking-wider text-amber-400/90">
                        {mood.kelvin}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-[#0b0b0c] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                data-cursor="pointer"
              >
                Book &ldquo;{activeMood.label}&rdquo; on WhatsApp →
              </a>
            </div>
          </div>

          {/* Right: Live Viewfinder Preview */}
          <div className="lg:col-span-7 relative">
            <div
              className={cn(
                "pointer-events-none absolute -inset-6 rounded-full blur-3xl transition-colors duration-700",
                activeMood.glowColor
              )}
              aria-hidden="true"
            />

            <div className="relative rounded-3xl border border-white/12 bg-[#141416] p-3 sm:p-4 shadow-2xl">
              <div className="relative aspect-[3/2] w-full rounded-2xl overflow-hidden bg-[#0b0b0c]">
                <motion.div
                  key={activeMood.id}
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, ease: MOTION_EASE }}
                  className="w-full h-full"
                >
                  <Image
                    src={activeMood.previewImage}
                    alt={`${activeMood.label} photography mood preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    quality={95}
                    className={cn(
                      "object-cover object-top transition-all duration-500",
                      activeMood.filterClass
                    )}
                  />
                </motion.div>

                {/* Live Viewfinder HUD Overlay */}
                <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em]">
                  <span className="rounded-full bg-[#0b0b0c]/80 border border-white/15 px-3 py-1 text-amber-300">
                    {activeMood.kelvin}
                  </span>
                  <span className="rounded-full bg-[#0b0b0c]/80 border border-white/15 px-3 py-1 text-[#ede8df]">
                    {activeMood.aperture} · RAW
                  </span>
                </div>
              </div>

              <div className="mt-3 px-2 flex items-center justify-between gap-4 text-xs text-[#9a948a]">
                <span>{activeMood.description}</span>
                <span className="font-mono text-amber-400 shrink-0">
                  {activeMood.label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
