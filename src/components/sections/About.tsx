"use client";

import React from "react";
import Image from "next/image";
import { ABOUT_CONTENT } from "@/data/content";
import { RevealText } from "@/components/ui/RevealText";
import { ImageReveal, LineReveal } from "@/components/ui/Reveal";

const SOCIAL_META: Array<{
  key: keyof typeof ABOUT_CONTENT.ownerSocials;
  label: string;
  icon: React.ReactNode;
}> = [
  {
    key: "instagram",
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    key: "facebook",
    label: "Facebook",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4">
        <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    key: "tiktok",
    label: "TikTok",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
  {
    key: "youtube",
    label: "YouTube",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4">
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" />
      </svg>
    ),
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4">
        <path d="M20 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-4.3A8.5 8.5 0 1 1 20 11.5Z" />
      </svg>
    ),
  },
];

export function About({
  content = ABOUT_CONTENT,
}: {
  content?: typeof ABOUT_CONTENT;
}) {
  const activeSocials = SOCIAL_META.filter(
    (s) => Boolean(content.ownerSocials?.[s.key]?.trim())
  );
  const personalEmail = content.ownerEmail?.trim();

  return (
    <section
      id="about"
      data-bg="#0b0b0c"
      className="py-24 sm:py-32 lg:py-36 bg-[#0b0b0c]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <LineReveal className="mb-12 sm:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Scrubbed word-by-word heading + VANU bio */}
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

            <div className="pt-6 border-t border-line space-y-4 max-w-xl gsap-fade-up">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-sans text-xl font-medium uppercase tracking-[0.06em] text-[#ede8df]">
                  {content.ownerName}
                </h3>
                <span className="text-xs uppercase tracking-[0.2em] text-amber-400">
                  {content.ownerRole}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#9a948a]">
                {content.ownerBio}
              </p>

              {/* Personal Email & Social Icon Links */}
              {(personalEmail || activeSocials.length > 0) && (
                <div className="pt-3 flex flex-wrap items-center gap-4">
                  {personalEmail && (
                    <a
                      href={`mailto:${personalEmail}`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs text-[#ede8df] hover:border-amber-400 hover:text-amber-300 transition-colors"
                      data-cursor="pointer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        className="w-3.5 h-3.5 text-amber-400"
                        aria-hidden="true"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="M3 7l9 6 9-6" />
                      </svg>
                      <span>{personalEmail}</span>
                    </a>
                  )}

                  {activeSocials.length > 0 && (
                    <div className="flex items-center gap-2">
                      {activeSocials.map((s) => (
                        <a
                          key={s.key}
                          href={content.ownerSocials[s.key]}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${content.ownerName} on ${s.label}`}
                          className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-[#9a948a] hover:border-amber-400 hover:text-amber-400 transition-colors"
                          data-cursor="pointer"
                        >
                          {s.icon}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right column: Owner Portrait */}
          <div className="lg:col-span-5">
            <ImageReveal
              parallax={0}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#141416]"
            >
              <Image
                src={content.ownerPortrait.src}
                alt={content.ownerPortrait.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority
                className="!absolute !inset-0 !h-full !w-full object-cover object-center"
              />
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
