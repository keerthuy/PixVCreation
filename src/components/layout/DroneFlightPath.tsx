"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/utils";
import { useSmoothScroll } from "./SmoothScroll";

export function DroneFlightPath() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const droneRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();
  const isDesktop = useMediaQuery("(min-width: 1280px)") && !prefersReducedMotion;

  useGSAP(
    () => {
      if (!isDesktop || !pathRef.current || !droneRef.current) return;

      const path = pathRef.current;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      gsap.to(droneRef.current, {
        y: "76vh",
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    },
    { scope: wrapRef, dependencies: [isDesktop] }
  );

  if (!isDesktop) return null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed right-5 top-20 bottom-12 w-8 z-30 hidden xl:block"
    >
      <svg
        viewBox="0 0 32 600"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <path
          ref={pathRef}
          d="M16 0 C26 120, 6 240, 16 360 C26 460, 10 540, 16 600"
          fill="none"
          stroke="rgba(245, 158, 11, 0.35)"
          strokeWidth="1.25"
        />
      </svg>

      {/* Small DJI Drone Icon + Scan Beam */}
      <div
        ref={droneRef}
        className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="w-6 h-6 rounded-full bg-[#0b0b0c] border border-amber-400/70 flex items-center justify-center shadow-[0_0_16px_rgba(245,158,11,0.65)]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="1.5"
            className="w-3.5 h-3.5"
          >
            <path d="M5 5l4 4m6 0l4-4M5 19l4-4m6 0l4 4" />
            <rect x="9" y="9" width="6" height="6" rx="1.5" />
          </svg>
        </div>
        <span className="w-4 h-6 bg-gradient-to-b from-amber-400/35 to-transparent blur-[2px]" />
      </div>
    </div>
  );
}
