"use client";

import React from "react";
import {
  GearIllustrationProps,
  StrokeCircle,
  StrokeLine,
  StrokePath,
  StrokeRect,
} from "./StrokePrimitives";

export function SonyA7IV({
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
      {/* Main mirrorless body */}
      <StrokePath
        animated={animated}
        d="M52 74 L98 74 L114 48 L194 48 L210 74 L262 74 Q274 74 274 86 L274 172 Q274 184 262 184 L52 184 Q40 184 40 172 L40 86 Q40 74 52 74 Z"
      />
      {/* Ergonomic grip contour */}
      <StrokePath
        animated={animated}
        delay={0.08}
        d="M84 74 L84 184 M48 92 Q66 92 68 116 L68 164 Q68 176 54 176"
      />
      {/* Mode dials & shutter */}
      <StrokeRect
        animated={animated}
        delay={0.12}
        x="60"
        y="60"
        width="26"
        height="14"
        rx="2"
      />
      <StrokeRect
        animated={animated}
        delay={0.14}
        x="220"
        y="62"
        width="30"
        height="12"
        rx="2"
      />
      <StrokeLine animated={animated} delay={0.16} x1="138" y1="40" x2="170" y2="40" />
      {/* E-mount concentric rings */}
      <StrokeCircle animated={animated} delay={0.1} cx="164" cy="128" r="44" />
      <StrokeCircle animated={animated} delay={0.16} cx="164" cy="128" r="35" />
      <StrokeCircle animated={animated} delay={0.22} cx="164" cy="128" r="22" />
      {/* Full-frame sensor outline */}
      <StrokeRect
        animated={animated}
        delay={0.28}
        x="149"
        y="118"
        width="30"
        height="20"
        rx="1.5"
      />
      {/* Recording / AF indicator */}
      <StrokeCircle animated={animated} delay={0.32} cx="110" cy="94" r="3" />
    </svg>
  );
}
