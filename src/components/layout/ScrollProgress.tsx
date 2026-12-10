"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "./SmoothScroll";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !barRef.current) return;

      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    },
    { dependencies: [prefersReducedMotion] }
  );

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none"
    >
      <div
        ref={barRef}
        id="scroll-progress-bar"
        className="h-full w-full bg-accent origin-left scale-x-0"
      />
    </div>
  );
}
