"use client";

import React from "react";
import {
  GearIllustrationProps,
  StrokeCircle,
  StrokeLine,
  StrokePath,
  StrokeRect,
} from "./StrokePrimitives";

export function DjiMini5Pro({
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
      {/* Fuselage body */}
      <StrokePath
        animated={animated}
        d="M142 74 Q160 66 178 74 L184 142 Q160 156 136 142 Z"
      />
      {/* Gimbal camera pod */}
      <StrokeRect
        animated={animated}
        delay={0.08}
        x="151"
        y="60"
        width="18"
        height="14"
        rx="4"
      />
      <StrokeCircle animated={animated} delay={0.12} cx="160" cy="67" r="4" />

      {/* Four folding arms */}
      <StrokeLine animated={animated} delay={0.14} x1="140" y1="90" x2="72" y2="62" />
      <StrokeLine animated={animated} delay={0.16} x1="180" y1="90" x2="248" y2="62" />
      <StrokeLine animated={animated} delay={0.18} x1="138" y1="126" x2="76" y2="156" />
      <StrokeLine animated={animated} delay={0.2} x1="182" y1="126" x2="244" y2="156" />

      {/* Rotor hubs & spinning propeller arcs */}
      <StrokeCircle animated={animated} delay={0.22} cx="72" cy="62" r="5" />
      <StrokeCircle animated={animated} delay={0.24} cx="248" cy="62" r="5" />
      <StrokeCircle animated={animated} delay={0.26} cx="76" cy="156" r="5" />
      <StrokeCircle animated={animated} delay={0.28} cx="244" cy="156" r="5" />

      <StrokeCircle animated={animated} delay={0.3} cx="72" cy="62" r="26" strokeDasharray="18 8" strokeOpacity="0.65" />
      <StrokeCircle animated={animated} delay={0.32} cx="248" cy="62" r="26" strokeDasharray="18 8" strokeOpacity="0.65" />
      <StrokeCircle animated={animated} delay={0.34} cx="76" cy="156" r="24" strokeDasharray="16 8" strokeOpacity="0.65" />
      <StrokeCircle animated={animated} delay={0.36} cx="244" cy="156" r="24" strokeDasharray="16 8" strokeOpacity="0.65" />
    </svg>
  );
}
