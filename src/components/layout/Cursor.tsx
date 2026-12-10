"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { MOTION_SPRING } from "@/lib/motion";
import { useMediaQuery } from "@/lib/utils";
import { useSmoothScroll } from "./SmoothScroll";

type CursorMode = "default" | "pointer" | "view" | "play";

export function Cursor() {
  const { prefersReducedMotion } = useSmoothScroll();
  const finePointer = useMediaQuery("(pointer: fine)");
  const enabled = finePointer && !prefersReducedMotion;
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, MOTION_SPRING.cursorDot);
  const dotY = useSpring(mouseY, MOTION_SPRING.cursorDot);
  const ringX = useSpring(mouseX, MOTION_SPRING.cursorRing);
  const ringY = useSpring(mouseY, MOTION_SPRING.cursorRing);
  const glowX = useSpring(mouseX, MOTION_SPRING.preview);
  const glowY = useSpring(mouseY, MOTION_SPRING.preview);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const playEl = target?.closest("[data-cursor='play']");
      if (playEl) {
        setMode("play");
        return;
      }
      const viewEl = target?.closest("[data-cursor='view']");
      if (viewEl) {
        setMode("view");
        return;
      }
      const pointerEl = target?.closest(
        "[data-cursor='pointer'], a, button, input, select, textarea"
      );
      if (pointerEl) {
        setMode("pointer");
        return;
      }
      setMode("default");
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  const isPill = mode === "view" || mode === "play";

  return (
    <div
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-[70]"
      aria-hidden="true"
    >
      {/* Soft Amber Flashlight Glow */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ opacity: visible ? 0.16 : 0 }}
        className="fixed top-0 left-0 w-72 h-72 rounded-full bg-amber-500 blur-[90px]"
      />

      {/* Trailing Ring / View-Play Pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPill ? 2.15 : mode === "pointer" ? 1.45 : 1,
          backgroundColor: isPill
            ? "rgba(245, 158, 11, 0.95)"
            : "rgba(0,0,0,0)",
          borderColor:
            mode === "default"
              ? "rgba(237, 232, 223, 0.4)"
              : "rgba(245, 158, 11, 0.9)",
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border flex items-center justify-center"
      >
        {isPill && (
          <span className="text-[7px] font-sans font-semibold uppercase tracking-[0.2em] text-[#0b0b0c]">
            {mode === "play" ? "Play" : "View"}
          </span>
        )}
      </motion.div>

      {/* Center Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !isPill ? 1 : 0,
          scale: mode === "pointer" ? 0.5 : 1,
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-amber-400"
      />
    </div>
  );
}
