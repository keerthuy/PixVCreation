"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

const FILM_FRAMES = [
  { src: "/images/wedding-3.jpg", label: "01 · WEDDING" },
  { src: "/images/puberty-4.jpg", label: "02 · PUBERTY" },
  { src: "/images/temple-1.jpg", label: "03 · TEMPLE" },
  { src: "/images/model-2.jpg", label: "04 · MODEL" },
  { src: "/images/birthday-3.jpg", label: "05 · BIRTHDAY" },
  { src: "/images/maternity-common.jpg", label: "06 · MATERNITY" },
];

export function FilmStripGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current || !trackRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        if (!track) return;
        const distance = track.scrollWidth - window.innerWidth + 120;

        gsap.to(track, {
          x: -Math.max(200, distance),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 10%",
            end: () => `+=${Math.max(600, distance)}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="35mm Film strip gallery"
      className="relative py-20 sm:py-24 bg-[#0b0b0c] overflow-hidden border-t border-white/10"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
            35mm Contact Reel
          </p>
          <h2 className="font-sans font-medium tracking-[-0.03em] text-[#ede8df] text-[clamp(1.85rem,3.6vw,3rem)] mt-1">
            Moments in Motion
          </h2>
        </div>
        <span className="hidden lg:inline text-[11px] font-mono uppercase tracking-[0.22em] text-[#9a948a]">
          Scroll to advance strip →
        </span>
      </div>

      {/* Film Strip Container */}
      <div className="border-y border-white/15 bg-[#121214] py-4">
        {/* Top Sprocket Holes */}
        <div
          aria-hidden="true"
          className="h-3 mb-4 opacity-35"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0 18px, #ede8df 18px 30px, transparent 30px 48px)",
          }}
        />

        <div
          ref={trackRef}
          className="flex gap-6 px-5 sm:px-8 lg:px-12 overflow-x-auto lg:overflow-visible no-scrollbar"
        >
          {FILM_FRAMES.map((frame, idx) => (
            <div
              key={frame.label}
              className="shrink-0 w-72 sm:w-80 space-y-2 transition-transform duration-500 hover:scale-[1.02]"
              style={{
                transform: `rotate(${idx % 2 === 0 ? "-0.8deg" : "0.8deg"})`,
              }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/15 bg-[#0b0b0c]">
                <Image
                  src={frame.src}
                  alt={frame.label}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <p className="text-[10px] font-mono tracking-[0.24em] text-amber-400/85">
                {frame.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Sprocket Holes */}
        <div
          aria-hidden="true"
          className="h-3 mt-4 opacity-35"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0 18px, #ede8df 18px 30px, transparent 30px 48px)",
          }}
        />
      </div>
    </section>
  );
}
