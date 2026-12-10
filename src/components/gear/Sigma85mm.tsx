"use client";

import React from "react";
import {
  GearIllustrationProps,
  StrokeCircle,
  StrokeLine,
  StrokePath,
  StrokeRect,
} from "./StrokePrimitives";

export function Sigma85mm({
  animated = "motion",
  className = "w-full h-full",
}: GearIllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      stroke="#C9A66B"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Side profile of 85mm prime barrel */}
      <StrokePath
        animated={animated}
        d="M54 78 L78 78 L86 68 L224 68 L236 62 L264 62 L264 158 L236 158 L224 152 L86 152 L78 142 L54 142 Z"
      />
      {/* Mount flange & hood rim */}
      <StrokeLine animated={animated} delay={0.08} x1="78" y1="78" x2="78" y2="142" />
      <StrokeLine animated={animated} delay={0.1} x1="224" y1="68" x2="224" y2="152" />
      {/* Aperture & focus rings */}
      <StrokeRect
        animated={animated}
        delay={0.14}
        x="104"
        y="68"
        width="24"
        height="84"
      />
      <StrokeRect
        animated={animated}
        delay={0.18}
        x="146"
        y="68"
        width="56"
        height="84"
      />
      {/* Rotating focus-ring ticks */}
      <g className="gear-lens-ring origin-[174px_110px]">
        <StrokeLine animated={animated} delay={0.22} x1="156" y1="76" x2="156" y2="144" />
        <StrokeLine animated={animated} delay={0.24} x1="168" y1="76" x2="168" y2="144" />
        <StrokeLine animated={animated} delay={0.26} x1="180" y1="76" x2="180" y2="144" />
        <StrokeLine animated={animated} delay={0.28} x1="192" y1="76" x2="192" y2="144" />
      </g>
      {/* AF/MF switch */}
      <StrokeRect
        animated={animated}
        delay={0.3}
        x="132"
        y="102"
        width="8"
        height="16"
        rx="1.5"
      />
      {/* Subtle front glass reflection arc */}
      <StrokeCircle animated={animated} delay={0.32} cx="264" cy="110" r="14" strokeOpacity="0.45" />
    </svg>
  );
}
