"use client";

import React from "react";
import {
  GearIllustrationProps,
  StrokeLine,
  StrokePath,
  StrokeRect,
} from "./StrokePrimitives";

export function Sigma28105mm({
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
      {/* Extended 28-105mm zoom barrel */}
      <StrokePath
        animated={animated}
        d="M36 82 L60 82 L72 68 L242 64 L256 58 L282 58 L282 162 L256 162 L242 156 L72 152 L60 138 L36 138 Z"
      />
      <StrokeLine animated={animated} delay={0.08} x1="60" y1="82" x2="60" y2="138" />
      <StrokeLine animated={animated} delay={0.1} x1="242" y1="64" x2="242" y2="156" />
      {/* Zoom ring */}
      <StrokeRect
        animated={animated}
        delay={0.14}
        x="96"
        y="68"
        width="54"
        height="84"
      />
      {/* Focus ring */}
      <StrokeRect
        animated={animated}
        delay={0.18}
        x="174"
        y="66"
        width="48"
        height="88"
      />
      <g className="gear-lens-ring origin-[198px_110px]">
        <StrokeLine animated={animated} delay={0.22} x1="184" y1="74" x2="184" y2="146" />
        <StrokeLine animated={animated} delay={0.24} x1="198" y1="74" x2="198" y2="146" />
        <StrokeLine animated={animated} delay={0.26} x1="212" y1="74" x2="212" y2="146" />
      </g>
      {/* Focal scale window */}
      <StrokeRect
        animated={animated}
        delay={0.28}
        x="154"
        y="100"
        width="16"
        height="20"
        rx="2"
      />
      {/* Zoom ring knurl lines */}
      <StrokeLine animated={animated} delay={0.3} x1="110" y1="76" x2="110" y2="144" />
      <StrokeLine animated={animated} delay={0.32} x1="124" y1="76" x2="124" y2="144" />
      <StrokeLine animated={animated} delay={0.34} x1="138" y1="76" x2="138" y2="144" />
    </svg>
  );
}
