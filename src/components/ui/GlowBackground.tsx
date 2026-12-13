"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

interface GlowBackgroundProps {
  variant?: "hero" | "section" | "horizon";
  className?: string;
}

export function GlowBackground({
  variant = "section",
  className,
}: GlowBackgroundProps) {
  const { prefersReducedMotion } = useSmoothScroll();

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {/* Top-right / edge warm amber radial bloom */}
      <div
        className={cn(
          "absolute rounded-full blur-[120px]",
          variant === "hero" &&
            "-top-32 -right-24 w-[520px] h-[520px] bg-amber-500/20",
          variant === "section" &&
            "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[340px] bg-amber-500/10",
          variant === "horizon" &&
            "-bottom-44 left-1/2 -translate-x-1/2 w-[780px] h-[380px] bg-amber-500/25"
        )}
      />

      {/* Secondary soft rose edge glow */}
      {variant === "hero" && (
        <div className="absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-accent-rose/12 blur-[120px]" />
      )}

      {/* Animated diagonal light streak across top-right (Hero) */}
      {variant === "hero" && !prefersReducedMotion && (
        <motion.div
          initial={{ x: "30%", y: "-30%", opacity: 0.2 }}
          animate={{
            x: ["-10%", "25%", "-10%"],
            y: ["-15%", "10%", "-15%"],
            opacity: [0.22, 0.45, 0.22],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 right-[-10%] w-[520px] h-[140px] -rotate-[28deg] bg-gradient-to-r from-transparent via-amber-400/25 to-transparent blur-2xl"
        />
      )}
    </div>
  );
}
