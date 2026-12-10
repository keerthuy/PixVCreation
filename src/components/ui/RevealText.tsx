"use client";

import React, { useRef } from "react";
import { motion } from "motion/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

interface RevealTextProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p";
  mode?: "mount" | "scrub";
  ready?: boolean;
  className?: string;
}

export function RevealText({
  children,
  as: Tag = "h2",
  mode = "mount",
  ready = true,
  className,
}: RevealTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();
  const words = children.split(" ");

  useGSAP(
    () => {
      if (mode !== "scrub" || prefersReducedMotion || !containerRef.current) return;

      const wordEls = gsap.utils.toArray<HTMLElement>(
        ".scrub-word",
        containerRef.current
      );
      if (!wordEls.length) return;

      gsap.fromTo(
        wordEls,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            end: "bottom 48%",
            scrub: true,
          },
        }
      );
    },
    { scope: containerRef, dependencies: [mode, prefersReducedMotion] }
  );

  if (mode === "scrub") {
    return (
      <Tag
        ref={containerRef as React.RefObject<never>}
        className={cn("leading-tight", className)}
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="scrub-word inline-block mr-[0.26em] will-change-[opacity]"
          >
            {word}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={cn("leading-tight", className)}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, filter: "blur(12px)", y: 20 }
          }
          animate={
            ready
              ? { opacity: 1, filter: "blur(0px)", y: 0 }
              : { opacity: 0, filter: "blur(12px)", y: 20 }
          }
          transition={{
            duration: 0.75,
            delay: prefersReducedMotion ? 0 : idx * 0.06,
            ease: MOTION_EASE,
          }}
          className="inline-block mr-[0.26em]"
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
