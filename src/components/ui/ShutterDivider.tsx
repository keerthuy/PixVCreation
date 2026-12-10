"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { GSAP_EASE } from "@/lib/motion";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

export function ShutterDivider() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !wrapRef.current) return;

      gsap.fromTo(
        ".shutter-iris-blades",
        { rotation: -45, scale: 0.7, opacity: 0.3 },
        {
          rotation: 15,
          scale: 1.05,
          opacity: 1,
          ease: GSAP_EASE.out,
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 88%",
            end: "bottom 20%",
            scrub: true,
          },
        }
      );
    },
    { scope: wrapRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative py-10 flex items-center justify-center overflow-hidden bg-[#0b0b0c]"
    >
      <div className="h-px flex-1 bg-white/10" />
      <svg
        viewBox="0 0 80 80"
        className="shutter-iris-blades w-12 h-12 mx-4 text-amber-400/75 shrink-0"
      >
        <circle
          cx="40"
          cy="40"
          r="34"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
        <circle
          cx="40"
          cy="40"
          r="12"
          fill="none"
          stroke="#ede8df"
          strokeWidth="1"
          strokeOpacity="0.5"
        />
        {[
          "M40 6 L48 28",
          "M70 23 L50 35",
          "M70 57 L48 47",
          "M40 74 L32 52",
          "M10 57 L30 45",
          "M10 23 L32 33",
        ].map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        ))}
      </svg>
      <div className="h-px flex-1 bg-white/10" />
    </div>
  );
}
