"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ScrollTrigger } from "@/lib/gsap";
import {
  WORK_CATEGORIES,
  WORK_PROJECTS,
  WorkCategory,
  WorkProject,
} from "@/data/content";
import { MOTION_EASE, MOTION_SPRING } from "@/lib/motion";
import { SplitText } from "@/components/ui/SplitText";
import { ImageReveal, LineReveal } from "@/components/ui/Reveal";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

const aspectClasses: Record<WorkProject["aspect"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
};

const SELECTED_CONTACT_IDS = new Set([
  "wedding-jaffna-01",
  "puberty-ceremony-01",
  "temple-festival-01",
]);

function WorkCard({
  project,
  index,
  onSelect,
  prefersReducedMotion,
}: {
  project: WorkProject;
  index: number;
  onSelect: (p: WorkProject) => void;
  prefersReducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVideoCard = project.category === "Videography";
  const isContactSelected = SELECTED_CONTACT_IDS.has(project.id);

  useEffect(() => {
    if (!isVideoCard || !videoRef.current) return;
    if (hovered) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [hovered, isVideoCard]);

  return (
    <motion.article
      layout
      transition={MOTION_SPRING.layout}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "work-card group cursor-pointer relative",
        index % 3 === 1 ? "lg:mt-12" : ""
      )}
      data-cursor={isVideoCard ? "play" : "view"}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="w-full text-left focus:outline-none cursor-pointer"
        aria-label={`Open ${project.title} gallery`}
      >
        <motion.div
          layoutId={`work-card-${project.id}`}
          whileHover={{ scale: 0.99 }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="relative"
        >
          <ImageReveal
            className={cn(
              "w-full rounded-2xl border border-white/10 bg-[#0b0b0c] relative",
              aspectClasses[project.aspect]
            )}
          >
            {/* Viewfinder Focus Effect: blur -> sharp on viewport entry */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { filter: "blur(8px)", scale: 1.04 }
              }
              whileInView={{ filter: "blur(0px)", scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, ease: MOTION_EASE }}
              className="w-full h-full"
            >
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
              />
            </motion.div>

            {/* Cinematic Video Hover Preview + Letterbox Bars */}
            {isVideoCard && (
              <>
                <video
                  ref={videoRef}
                  muted
                  loop
                  playsInline
                  preload="none"
                  className={cn(
                    "absolute inset-0 w-full h-full object-cover transition-opacity duration-500",
                    hovered ? "opacity-100" : "opacity-0"
                  )}
                >
                  <source src="/videos/hero-reel.mp4" type="video/mp4" />
                </video>

                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute top-0 inset-x-0 bg-black transition-all duration-300",
                    hovered ? "h-5" : "h-0"
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute bottom-0 inset-x-0 bg-black transition-all duration-300",
                    hovered ? "h-5" : "h-0"
                  )}
                />
              </>
            )}

            {/* Viewfinder AF Corner Brackets + Tag */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-amber-400" />
              <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-amber-400" />
              <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-amber-400" />
              <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-amber-400" />
              <span className="absolute top-1.5 right-2 text-[9px] font-mono tracking-widest text-amber-300 bg-[#0b0b0c]/75 px-1.5 py-0.5">
                {isVideoCard ? "REC" : "AF"}
              </span>
            </div>
          </ImageReveal>

          {/* Red Grease-Pencil Contact Sheet Circle on Selected Shots */}
          {isContactSelected && (
            <svg
              viewBox="0 0 120 40"
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -right-2 w-20 h-8 text-red-500/80"
            >
              <motion.ellipse
                cx="60"
                cy="20"
                rx="52"
                ry="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, delay: 0.2, ease: MOTION_EASE }}
              />
            </svg>
          )}
        </motion.div>

        <div className="mt-4 flex items-baseline justify-between gap-4">
          <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-amber-400">
              {project.category}
            </p>
            <h3 className="font-sans text-lg sm:text-xl font-medium text-[#ede8df] mt-1 group-hover:text-amber-300 transition-colors">
              {project.title}
            </h3>
          </div>
          <span className="text-xs text-[#9a948a] shrink-0">
            {project.year}
          </span>
        </div>
      </button>
    </motion.article>
  );
}

export function Work({
  projects = WORK_PROJECTS,
}: {
  projects?: WorkProject[];
}) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(
    null
  );
  const { prefersReducedMotion } = useSmoothScroll();

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory, projects]);

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 450);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  return (
    <section
      id="selected-work"
      data-bg="#141416"
      className="py-24 sm:py-32 lg:py-36 bg-[#141416]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <LineReveal className="mb-12 sm:mb-16" />

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
              Contact Sheet &amp; Portfolio
            </p>
            <SplitText
              as="h2"
              className="font-sans font-medium tracking-[-0.03em] leading-[1.05] text-[#ede8df] text-[clamp(2.25rem,4.5vw,4rem)]"
            >
              Selected Work
            </SplitText>
          </div>
          <p className="gsap-fade-up text-sm text-[#9a948a] max-w-md">
            Curated frames across Tamil weddings, puberty ceremony albums,
            temple festivals, portraits, and commercial productions.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="flex flex-wrap gap-2 sm:gap-2.5 mb-12 pb-6 border-b border-white/10"
        >
          {WORK_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors cursor-pointer",
                  isActive
                    ? "text-[#0b0b0c] border-amber-400"
                    : "bg-transparent text-[#9a948a] border-white/12 hover:border-amber-400/60 hover:text-[#ede8df]"
                )}
                data-cursor="pointer"
              >
                {isActive && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={MOTION_SPRING.layout}
                    className="absolute inset-0 rounded-full bg-amber-400 -z-0"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 items-start"
        >
          {filteredProjects.map((project, index) => (
            <WorkCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </motion.div>
      </div>

      <Lightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
