"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

interface ScrollSectionProps {
  id?: string;
  theme?: "dark" | "light";
  children: React.ReactNode;
  className?: string;
}

export function ScrollSection({
  id,
  theme = "dark",
  children,
  className,
}: ScrollSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || theme !== "light" || !sectionRef.current || !curtainRef.current) {
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          curtainRef.current,
          { clipPath: "inset(18% 0% 0% 0% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 92%",
              end: "top 25%",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [theme, prefersReducedMotion] }
  );

  if (theme === "light") {
    return (
      <section
        ref={sectionRef}
        id={id}
        className={cn("relative bg-[#0b0b0c] text-[#0b0b0c]", className)}
      >
        <div
          ref={curtainRef}
          className="relative bg-[#faf9f6] text-[#0b0b0c] py-24 sm:py-32 lg:py-36"
        >
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn("relative bg-[#0b0b0c] text-[#ede8df]", className)}
    >
      {children}
    </section>
  );
}
