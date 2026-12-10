"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { GSAP_DURATION, GSAP_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  parallax?: number;
}

export function ImageReveal({
  children,
  className,
  parallax = 0,
}: ImageRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      const el = wrapRef.current;
      if (!el || prefersReducedMotion) return;

      const media = el.querySelector("img, video");

      gsap.fromTo(
        el,
        { clipPath: "inset(14% 0% 0% 0%)", opacity: 0.4 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: GSAP_DURATION.reveal,
          ease: GSAP_EASE.expo,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );

      if (media) {
        gsap.fromTo(
          media,
          { scale: 1.12 },
          {
            scale: 1,
            duration: GSAP_DURATION.hero,
            ease: GSAP_EASE.out,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );

        if (parallax !== 0) {
          const mm = gsap.matchMedia();
          mm.add("(min-width: 1024px)", () => {
            gsap.to(media, {
              yPercent: parallax,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          });
        }
      }
    },
    { scope: wrapRef, dependencies: [parallax, prefersReducedMotion] }
  );

  return (
    <div ref={wrapRef} className={cn("relative overflow-hidden", className)}>
      {children}
    </div>
  );
}

interface LineRevealProps {
  className?: string;
}

export function LineReveal({ className }: LineRevealProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      const el = lineRef.current;
      if (!el || prefersReducedMotion) return;

      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: GSAP_DURATION.line,
          ease: GSAP_EASE.expo,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        }
      );
    },
    { scope: lineRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <div
      ref={lineRef}
      className={cn("h-px w-full bg-line origin-left", className)}
      aria-hidden="true"
    />
  );
}
