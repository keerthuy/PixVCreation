"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { WorkProject } from "@/data/content";
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from "@/lib/motion";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

interface LightboxProps {
  project: WorkProject | null;
  onClose: () => void;
}

export function Lightbox({ project, onClose }: LightboxProps) {
  const [slideState, setSlideState] = useState<{
    projectId: string | null;
    index: number;
  }>({ projectId: null, index: 0 });
  const { pause, resume } = useSmoothScroll();

  const index =
    project && slideState.projectId === project.id ? slideState.index : 0;

  const total = project?.gallery.length ?? 0;

  const next = useCallback(() => {
    if (!project || total <= 1) return;
    setSlideState((prev) => {
      const current = prev.projectId === project.id ? prev.index : 0;
      return { projectId: project.id, index: (current + 1) % total };
    });
  }, [project, total]);

  const prev = useCallback(() => {
    if (!project || total <= 1) return;
    setSlideState((prev) => {
      const current = prev.projectId === project.id ? prev.index : 0;
      return { projectId: project.id, index: (current - 1 + total) % total };
    });
  }, [project, total]);

  useEffect(() => {
    if (!project) return;
    pause();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
      resume();
    };
  }, [project, onClose, next, prev, pause, resume]);

  const activeImage = project
    ? (project.gallery[index] ?? project.cover)
    : null;

  return (
    <AnimatePresence>
      {project && activeImage && (
        <motion.div
          key="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE }}
          className="fixed inset-0 z-50 bg-bg/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-accent">
                {project.category} · {project.location}
              </p>
              <h3 className="font-serif text-xl sm:text-2xl text-text mt-1">
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="px-4 py-2 border border-line text-xs uppercase tracking-[0.2em] text-text hover:border-accent hover:text-accent transition-colors cursor-pointer"
              data-cursor="pointer"
            >
              Close [ESC]
            </button>
          </div>

          {/* Main image frame with shared layoutId & swipe drag */}
          <div className="relative flex-1 my-6 flex items-center justify-center min-h-0 overflow-hidden">
            <motion.div
              layoutId={`work-card-${project.id}`}
              transition={MOTION_SPRING.layout}
              drag={total > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) next();
                if (info.offset.x > 60) prev();
              }}
              className="relative w-full h-full max-w-5xl max-h-[70vh] flex items-center justify-center cursor-grab active:cursor-grabbing"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${project.id}-${index}`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: MOTION_EASE }}
                  className="flex items-center justify-center max-h-[70vh]"
                >
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    width={activeImage.width}
                    height={activeImage.height}
                    className="max-h-[70vh] w-auto h-auto object-contain border border-line select-none pointer-events-none"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Bottom controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-line pt-4">
            <p className="text-sm text-muted max-w-xl">{project.caption}</p>
            <div className="flex items-center gap-4 self-end sm:self-auto">
              <span className="text-xs tracking-[0.2em] text-muted tabular-nums">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              {total > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous image"
                    className="px-3 py-2 border border-line text-xs uppercase tracking-widest text-text hover:border-accent hover:text-accent transition-colors cursor-pointer"
                    data-cursor="pointer"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next image"
                    className="px-3 py-2 border border-line text-xs uppercase tracking-widest text-text hover:border-accent hover:text-accent transition-colors cursor-pointer"
                    data-cursor="pointer"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
