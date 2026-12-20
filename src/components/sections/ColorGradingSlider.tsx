"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";

export function ColorGradingSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(5, Math.min(95, next)));
  };

  return (
    <section
      aria-label="Before and after color grading comparison"
      className="py-24 sm:py-32 bg-[#0b0b0c] border-t border-white/10"
    >
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
            Post-Production Craft
          </p>
          <h2 className="font-sans font-medium tracking-[-0.03em] text-[#ede8df] text-[clamp(2rem,4vw,3.25rem)]">
            Raw Capture vs. Studio Color Grade
          </h2>
          <p className="text-sm text-[#9a948a]">
            Drag the handle to compare a flat camera profile against our finished
            warm editorial grade.
          </p>
        </div>

        <div
          ref={containerRef}
          onPointerDown={(e) => {
            setDragging(true);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
          className="relative aspect-[3/2] w-full rounded-3xl overflow-hidden border border-white/15 select-none touch-none cursor-ew-resize"
        >
          {/* After: Rich Graded Photo */}
          <Image
            src="/images/wedding-1.jpg"
            alt="Color-graded Tamil wedding portrait"
            fill
            sizes="(max-width: 1100px) 100vw, 1100px"
            quality={95}
            className="object-cover object-top pointer-events-none"
          />

          {/* Before: Flat LOG / Ungraded Simulation */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
          >
            <Image
              src="/images/wedding-1.jpg"
              alt="Raw flat profile wedding portrait"
              fill
              sizes="(max-width: 1100px) 100vw, 1100px"
              quality={95}
              className="object-cover object-top saturate-[0.35] contrast-[0.78] brightness-[1.06]"
            />
            <span className="absolute top-4 left-4 rounded-full bg-[#0b0b0c]/80 border border-white/15 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-[#ede8df]">
              RAW / LOG
            </span>
          </div>

          <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-amber-500/90 px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#0b0b0c]">
            GRADED
          </span>

          {/* Divider Line & Handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-px bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.9)]"
            style={{ left: `${percent}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0b0b0c] border-2 border-amber-400 flex items-center justify-center text-xs text-amber-300 shadow-lg">
              ⇄
            </div>
          </div>

          {/* Accessible Range Input for Keyboard Users */}
          <input
            type="range"
            min={5}
            max={95}
            value={Math.round(percent)}
            onChange={(e) => setPercent(Number(e.target.value))}
            aria-label="Color grading comparison slider"
            className="sr-only"
          />
        </div>
      </div>
    </section>
  );
}
