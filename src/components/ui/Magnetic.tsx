"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { MOTION_SPRING } from "@/lib/motion";
import { useMediaQuery } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({
  children,
  className = "inline-block",
  strength = 0.28,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();
  const finePointer = useMediaQuery("(pointer: fine)") && !prefersReducedMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, MOTION_SPRING.magnetic);
  const springY = useSpring(y, MOTION_SPRING.magnetic);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!finePointer || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={finePointer ? { x: springX, y: springY } : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}
