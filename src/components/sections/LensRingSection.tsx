"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

const FOCAL_STOPS = ["28", "35", "50", "85"] as const;

export function LensRingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const [focal, setFocal] = useState<string>("28");
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(ringRef.current, {
          rotation: 135,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            scrub: true,
            onUpdate: (self) => {
              const idx = Math.min(
                FOCAL_STOPS.length - 1,
                Math.floor(self.progress * FOCAL_STOPS.length)
              );
              setFocal(FOCAL_STOPS[idx]);
            },
          },
        });

        gsap.fromTo(
          imgRef.current,
          { scale: 1 },
          {
            scale: 1.38,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              end: "bottom 20%",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Lens focal length zoom showcase"
      className="relative py-24 sm:py-32 bg-[#0b0b0c] overflow-hidden border-t border-white/10"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Rotating Lens Ring & Focal Readout */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
            Sigma 28–105mm F2.8 &amp; 85mm F1.4
          </p>
          <h2 className="font-sans font-medium tracking-[-0.03em] text-[#ede8df] text-[clamp(2rem,4vw,3.5rem)] leading-tight">
            From Wide Story to Intimate Portrait
          </h2>

          {/* Interactive Focal Dial */}
          <div className="relative w-52 h-52 flex items-center justify-center">
            <svg
              ref={ringRef}
              viewBox="0 0 200 200"
              className="w-full h-full text-amber-400/70"
              aria-hidden="true"
            >
              <circle
                cx="100"
                cy="100"
                r="92"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="3 6"
              />
              <circle
                cx="100"
                cy="100"
                r="74"
                fill="none"
                stroke="rgba(237,232,223,0.2)"
                strokeWidth="1"
              />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="100"
                  y1="10"
                  x2="100"
                  y2="20"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  transform={`rotate(${deg} 100 100)`}
                />
              ))}
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-4xl font-semibold text-[#ede8df] tabular-nums">
                {focal}
                <span className="text-base text-amber-400 ml-1">mm</span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#9a948a] mt-1">
                {FOCAL_STOPS.join(" · ")}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Zooming Frame */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[3/2] w-full rounded-3xl border border-white/12 overflow-hidden bg-[#141416]">
            <div ref={imgRef} className="w-full h-full">
              <Image
                src="/images/wedding-2.jpg"
                alt="Traditional Tamil wedding couple framed through Sigma optics"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                quality={95}
                className="object-cover object-top"
              />
            </div>
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-[#0b0b0c]/80 backdrop-blur-md border border-white/12 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-amber-300">
              OPTICAL ZOOM · {focal}MM
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
