"use client";

import React, { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

interface MarqueeProps {
  text: string;
}

export function Marquee({ text }: MarqueeProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !trackRef.current) return;

      const loop = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });

      const st = ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const dir = self.direction === -1 ? -1 : 1;
          const speedBoost = Math.min(3.5, Math.abs(velocity) / 450);
          gsap.to(loop, {
            timeScale: dir * (1 + speedBoost),
            duration: 0.35,
            overwrite: true,
          });
        },
      });

      return () => {
        st.kill();
        loop.kill();
      };
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Studio specialties"
      className="border-y border-line bg-bg-soft py-5 md:py-7 overflow-hidden select-none"
    >
      <div ref={trackRef} className="flex w-max whitespace-nowrap">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center">
            {[0, 1].map((item) => (
              <span
                key={`${group}-${item}`}
                className="font-serif text-2xl sm:text-3xl md:text-4xl tracking-[0.18em] text-text/80 uppercase shrink-0 pr-10"
              >
                {text} &nbsp;·&nbsp;
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
