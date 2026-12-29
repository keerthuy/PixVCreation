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

      {/* Movable goldish ambient orbs (Hero) */}
      {variant === "hero" && !prefersReducedMotion && (
        <>
          <motion.div
            animate={{
              x: ["-10%", "18%", "-6%", "-10%"],
              y: ["-6%", "14%", "4%", "-6%"],
              scale: [1, 1.15, 0.95, 1],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[12%] left-[18%] w-[360px] h-[360px] rounded-full bg-amber-500/18 blur-[110px]"
          />
          <motion.div
            animate={{
              x: ["12%", "-14%", "8%", "12%"],
              y: ["8%", "-10%", "12%", "8%"],
              scale: [1.05, 0.9, 1.12, 1.05],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[15%] right-[14%] w-[400px] h-[400px] rounded-full bg-yellow-600/14 blur-[120px]"
          />
        </>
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
