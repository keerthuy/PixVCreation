"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";

const FILM_FRAMES = [
  { src: "/images/wedding-3.jpg", label: "01 · WEDDING" },
  { src: "/images/puberty-4.jpg", label: "02 · PUBERTY" },
  { src: "/images/temple-1.jpg", label: "03 · TEMPLE" },
  { src: "/images/model-2.jpg", label: "04 · MODEL" },
  { src: "/images/birthday-3.jpg", label: "05 · BIRTHDAY" },
  { src: "/images/maternity-common.jpg", label: "06 · MATERNITY" },
];

export function FilmStripGallery() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragState = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    velocity: 0,
    lastX: 0,
    lastTime: 0,
    moved: 0,
    rafId: 0,
  });

  const stopInertia = () => {
    if (dragState.current.rafId) {
      cancelAnimationFrame(dragState.current.rafId);
      dragState.current.rafId = 0;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrollerRef.current) return;
    stopInertia();
    dragState.current.active = true;
    dragState.current.startX = e.clientX;
    dragState.current.lastX = e.clientX;
    dragState.current.lastTime = performance.now();
    dragState.current.scrollLeft = scrollerRef.current.scrollLeft;
    dragState.current.velocity = 0;
    dragState.current.moved = 0;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !scrollerRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    dragState.current.moved = Math.max(dragState.current.moved, Math.abs(dx));
    scrollerRef.current.scrollLeft = dragState.current.scrollLeft - dx;

    const now = performance.now();
    const dt = Math.max(1, now - dragState.current.lastTime);
    dragState.current.velocity = (e.clientX - dragState.current.lastX) / dt;
    dragState.current.lastX = e.clientX;
    dragState.current.lastTime = now;
  };

  const handlePointerEnd = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);

    let v = dragState.current.velocity * 18;
    const step = () => {
      if (!scrollerRef.current || Math.abs(v) < 0.4) return;
      scrollerRef.current.scrollLeft -= v;
      v *= 0.94;
      dragState.current.rafId = requestAnimationFrame(step);
    };
    dragState.current.rafId = requestAnimationFrame(step);
  };

  return (
    <section
      aria-label="35mm Film strip gallery"
      className="relative py-20 sm:py-24 bg-[#0b0b0c] overflow-hidden border-t border-white/10"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
            35mm Contact Reel
          </p>
          <h2 className="font-sans font-medium tracking-[-0.03em] text-[#ede8df] text-[clamp(1.85rem,3.6vw,3rem)] mt-1">
            Moments in Motion
          </h2>
        </div>
        <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9a948a]">
          Drag or swipe strip ↔
        </span>
      </div>

      {/* Film Strip Container */}
      <div className="border-y border-white/15 bg-[#121214] py-4 select-none">
        {/* Top Sprocket Holes */}
        <div
          aria-hidden="true"
          className="h-3 mb-4 opacity-35"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0 18px, #ede8df 18px 30px, transparent 30px 48px)",
          }}
        />

        <div
          ref={scrollerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={`flex gap-6 px-5 sm:px-8 lg:px-12 overflow-x-auto no-scrollbar touch-pan-y ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {FILM_FRAMES.map((frame, idx) => (
            <div
              key={frame.label}
              onClick={(e) => {
                if (dragState.current.moved > 8) {
                  e.preventDefault();
                }
              }}
              className="shrink-0 w-72 sm:w-80 space-y-2 transition-transform duration-300 hover:scale-[1.02]"
              style={{
                transform: `rotate(${idx % 2 === 0 ? "-0.8deg" : "0.8deg"})`,
              }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/15 bg-[#0b0b0c]">
                <Image
                  src={frame.src}
                  alt={frame.label}
                  fill
                  loading="lazy"
                  draggable={false}
                  className="object-cover object-top pointer-events-none select-none"
                />
              </div>
              <p className="text-[10px] font-mono tracking-[0.24em] text-amber-400/85">
                {frame.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Sprocket Holes */}
        <div
          aria-hidden="true"
          className="h-3 mt-4 opacity-35"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0 18px, #ede8df 18px 30px, transparent 30px 48px)",
          }}
        />
      </div>
    </section>
  );
}
