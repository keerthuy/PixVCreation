"use client";

import React from "react";
import {
  GearIllustrationProps,
  StrokeCircle,
  StrokeLine,
  StrokePath,
  StrokeRect,
} from "./StrokePrimitives";

export function DjiRs4({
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
      {/* Tripod base & grip handle */}
      <StrokePath animated={animated} d="M132 204 L160 184 L188 204" />
      <StrokeRect
        animated={animated}
        delay={0.08}
        x="151"
        y="124"
        width="18"
        height="60"
        rx="4"
      />
      {/* Pan motor joint */}
      <StrokeCircle animated={animated} delay={0.12} cx="160" cy="116" r="10" />

      {/* 3-Axis Gimbal Arm Assembly */}
      <g className="gear-gimbal-arm origin-[160px_116px]">
        <StrokePath
          animated={animated}
          delay={0.16}
          d="M160 106 L160 94 L112 94 Q102 94 102 82 L102 44 Q102 34 114 34 L196 34"
        />
        {/* Roll & Tilt motor joints */}
        <StrokeCircle animated={animated} delay={0.2} cx="102" cy="64" r="9" />
        <StrokeCircle animated={animated} delay={0.24} cx="204" cy="34" r="8" />
        {/* Quick-release camera plate & silhouette */}
        <StrokeLine animated={animated} delay={0.26} x1="138" y1="84" x2="188" y2="84" />
        <StrokeRect
          animated={animated}
          delay={0.3}
          x="144"
          y="54"
          width="38"
          height="26"
          rx="3"
        />
        <StrokeCircle animated={animated} delay={0.34} cx="166" cy="67" r="7" />
      </g>
    </svg>
  );
}
