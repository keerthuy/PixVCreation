"use client";

import React from "react";
import Image from "next/image";
import { ABOUT_CONTENT } from "@/data/content";
import { RevealText } from "@/components/ui/RevealText";
import { ImageReveal, LineReveal } from "@/components/ui/Reveal";

export function About({
  content = ABOUT_CONTENT,
}: {
  content?: typeof ABOUT_CONTENT;
}) {
  return (
    <section
      id="about"
      data-bg="#0b0b0c"
      className="py-24 sm:py-32 lg:py-36 bg-[#0b0b0c]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <LineReveal className="mb-12 sm:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Scrubbed word-by-word heading + Vanu bio */}
          <div className="lg:col-span-7 space-y-8">
            <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
              {content.eyebrow}
            </p>

            <RevealText
              as="h2"
              mode="scrub"
              className="font-sans font-medium tracking-[-0.03em] leading-[1.06] text-[#ede8df] text-[clamp(2.25rem,4.5vw,4rem)]"
            >
              {content.heading}
            </RevealText>

            <p className="gsap-fade-up text-base sm:text-lg leading-relaxed text-[#9a948a] max-w-2xl">
              {content.story}
            </p>

            <div className="pt-6 border-t border-line space-y-3 max-w-xl gsap-fade-up">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-sans text-xl font-medium text-[#ede8df]">
                  {content.ownerName}
                </h3>
                <span className="text-xs uppercase tracking-[0.2em] text-amber-400">
                  {content.ownerRole}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#9a948a]">
                {content.ownerBio}
              </p>
            </div>
          </div>

          {/* Right column: Owner Portrait */}
          <div className="lg:col-span-5">
            <ImageReveal
              parallax={-8}
              className="aspect-[4/5] w-full rounded-2xl border border-white/10 bg-[#141416]"
            >
              <Image
                src={content.ownerPortrait.src}
                alt={content.ownerPortrait.alt}
                width={content.ownerPortrait.width}
                height={content.ownerPortrait.height}
                className="w-full h-full object-cover object-top"
              />
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
