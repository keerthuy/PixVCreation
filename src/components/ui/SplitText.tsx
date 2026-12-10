"use client";

import React, { useRef } from "react";
import {
  gsap,
  SplitText as GsapSplitText,
  useGSAP,
} from "@/lib/gsap";
import { GSAP_DURATION, GSAP_EASE, GSAP_STAGGER } from "@/lib/motion";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

interface SplitTextProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  trigger?: "scroll" | "mount" | "manual";
  ready?: boolean;
  delay?: number;
}

export function SplitText({
  children,
  as: Tag = "p",
  className,
  trigger = "scroll",
  ready = true,
  delay = 0,
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      if (prefersReducedMotion) {
        gsap.set(el, { opacity: 1 });
        return;
      }

      if (trigger === "manual" && !ready) {
        gsap.set(el, { opacity: 0 });
        return;
      }

      gsap.set(el, { opacity: 1 });

      const split = GsapSplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
      });

      const animVars: gsap.TweenVars = {
        yPercent: 115,
        opacity: 0,
        duration: trigger === "manual" ? GSAP_DURATION.hero : GSAP_DURATION.reveal,
        ease: GSAP_EASE.expo,
        stagger: GSAP_STAGGER.lines,
        delay,
      };

      if (trigger === "scroll") {
        animVars.scrollTrigger = {
          trigger: el,
          start: "top 86%",
          once: true,
        };
      }

      const tween = gsap.from(split.lines, animVars);

      return () => {
        tween.kill();
        split.revert();
      };
    },
    { scope: containerRef, dependencies: [trigger, ready, delay, prefersReducedMotion] }
  );

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={className}>
      {children}
    </Tag>
  );
}
