"use client";

import React from "react";
import { motion } from "motion/react";
import { MOTION_EASE } from "@/lib/motion";

export interface GearIllustrationProps {
  animated?: "motion" | "none";
  className?: string;
}

interface PrimitiveBase {
  animated?: "motion" | "none";
  delay?: number;
  className?: string;
}

export function StrokePath({
  animated = "motion",
  delay = 0,
  className = "",
  d,
  ...rest
}: PrimitiveBase & React.SVGProps<SVGPathElement> & { d: string }) {
  if (animated === "none") {
    return <path d={d} className={`gear-stroke ${className}`} {...rest} />;
  }
  return (
    <motion.path
      d={d}
      className={className}
      initial={{ pathLength: 0, opacity: 0.15 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.05, delay, ease: MOTION_EASE }}
      {...(rest as React.ComponentProps<typeof motion.path>)}
    />
  );
}

export function StrokeCircle({
  animated = "motion",
  delay = 0,
  className = "",
  ...rest
}: PrimitiveBase & React.SVGProps<SVGCircleElement>) {
  if (animated === "none") {
    return <circle className={`gear-stroke ${className}`} {...rest} />;
  }
  return (
    <motion.circle
      className={className}
      initial={{ pathLength: 0, opacity: 0.15 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.05, delay, ease: MOTION_EASE }}
      {...(rest as React.ComponentProps<typeof motion.circle>)}
    />
  );
}

export function StrokeRect({
  animated = "motion",
  delay = 0,
  className = "",
  ...rest
}: PrimitiveBase & React.SVGProps<SVGRectElement>) {
  if (animated === "none") {
    return <rect className={`gear-stroke ${className}`} {...rest} />;
  }
  return (
    <motion.rect
      className={className}
      initial={{ pathLength: 0, opacity: 0.15 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.0, delay, ease: MOTION_EASE }}
      {...(rest as React.ComponentProps<typeof motion.rect>)}
    />
  );
}

export function StrokeLine({
  animated = "motion",
  delay = 0,
  className = "",
  ...rest
}: PrimitiveBase & React.SVGProps<SVGLineElement>) {
  if (animated === "none") {
    return <line className={`gear-stroke ${className}`} {...rest} />;
  }
  return (
    <motion.line
      className={className}
      initial={{ pathLength: 0, opacity: 0.15 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.85, delay, ease: MOTION_EASE }}
      {...(rest as React.ComponentProps<typeof motion.line>)}
    />
  );
}
