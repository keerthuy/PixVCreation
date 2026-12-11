"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import { HERO_CONTENT } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_EASE, MOTION_SPRING } from "@/lib/motion";
import { useMediaQuery } from "@/lib/utils";
import { RevealText } from "@/components/ui/RevealText";
import { Button } from "@/components/ui/Button";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

const HERO_DUST = [
  { id: "d1", left: "18%", top: "24%", size: 3, dur: 6.2, front: false },
  { id: "d2", left: "74%", top: "18%", size: 4, dur: 7.5, front: true },
  { id: "d3", left: "32%", top: "62%", size: 3, dur: 5.8, front: true },
  { id: "d4", left: "82%", top: "54%", size: 4, dur: 8.1, front: false },
  { id: "d5", left: "52%", top: "34%", size: 2, dur: 6.9, front: false },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo, preloaderDone, prefersReducedMotion } = useSmoothScroll();
  const finePointer = useMediaQuery("(pointer: fine)") && !prefersReducedMotion;

  // Desktop-only mouse parallax springs
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cutoutX = useSpring(mouseX, MOTION_SPRING.preview);
  const cutoutY = useSpring(mouseY, MOTION_SPRING.preview);
  const textX = useSpring(mouseX, MOTION_SPRING.cursorRing);
  const textY = useSpring(mouseY, MOTION_SPRING.cursorRing);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!finePointer || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(normX * 14);
    mouseY.set(normY * 10);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // GSAP ScrollTrigger: cutout moves slower & fades out toward next section
  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(".hero-cutout-scroll", {
          y: 60,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full flex items-end lg:items-center overflow-hidden bg-gradient-to-b from-[#0E1A33] via-[#091224] to-[#070C18] pt-28 pb-0 lg:pt-24"
    >
      {/* Subtle Navy/Silver Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-[#3A5BA0]/20 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* Left Column: Headline, Subline & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start text-left pb-6 lg:pb-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={
              preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
            }
            transition={{ duration: 0.65, ease: MOTION_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C7CCD6]/20 bg-[#C7CCD6]/[0.06] px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#C7CCD6] mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C7CCD6] animate-pulse" />
            <span>{HERO_CONTENT.subline}</span>
          </motion.div>

          <RevealText
            as="h1"
            mode="mount"
            ready={preloaderDone}
            className="font-sans font-medium tracking-[-0.04em] leading-[0.98] text-[#EDEFF4] text-[clamp(2.65rem,6vw,5.5rem)]"
          >
            {HERO_CONTENT.headline}
          </RevealText>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={
              preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.7, delay: 0.35, ease: MOTION_EASE }}
            className="mt-5 text-sm sm:text-base text-[#C7CCD6]/80 max-w-lg leading-relaxed"
          >
            Cinematic weddings, family milestones, and commercial visual stories
            crafted in Point Pedro, Jaffna.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={
              preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.7, delay: 0.48, ease: MOTION_EASE }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact");
              }}
              variant="primary"
              size="lg"
              className="rounded-full"
            >
              Book a shoot
            </Button>
            <Button
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#work");
              }}
              variant="outline"
              size="lg"
              className="rounded-full"
            >
              Explore Portfolio
            </Button>
          </motion.div>
        </div>

        {/* Right Column: Founder Cutout Anchored Bottom-Right */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end items-end self-end min-h-[380px] sm:min-h-[480px] lg:min-h-[84vh]">
          {/* Pulsing Silver-Blue Radial Glow Behind Founder */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.12, 1], opacity: [0.28, 0.48, 0.28] }
            }
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-12 right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-12 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#7CA3E8]/25 blur-[95px]"
          />

          {/* Large Faint Outlined "PIX V" Behind Founder */}
          <motion.div
            aria-hidden="true"
            style={
              finePointer
                ? { x: textX, y: textY, scale: -1.2 }
                : undefined
            }
            className="pointer-events-none absolute top-10 lg:top-20 right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-6 font-sans font-bold text-[5.5rem] sm:text-[8.5rem] lg:text-[10.5rem] leading-none tracking-[-0.04em] text-transparent select-none whitespace-nowrap"
          >
            <span style={{ WebkitTextStroke: "1px rgba(199, 204, 214, 0.14)" }}>
              PIX V
            </span>
          </motion.div>

          {/* Back Dust Particles */}
          {!prefersReducedMotion &&
            HERO_DUST.filter((d) => !d.front).map((d) => (
              <motion.span
                key={d.id}
                aria-hidden="true"
                style={{
                  left: d.left,
                  top: d.top,
                  width: d.size,
                  height: d.size,
                }}
                animate={{ y: [0, -16, 0], opacity: [0.2, 0.6, 0.2] }}
                transition={{
                  duration: d.dur,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute rounded-full bg-[#C7CCD6]/70"
              />
            ))}

          {/* GSAP Scroll Container + Motion Entrance & Mouse Parallax */}
          <div className="hero-cutout-scroll relative w-full max-w-[420px] sm:max-w-[500px] lg:max-w-[620px]">
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: 48, filter: "blur(8px)" }
              }
              animate={
                preloaderDone
                  ? { opacity: 1, x: 0, filter: "blur(0px)" }
                  : { opacity: 0 }
              }
              transition={{ duration: 0.9, delay: 0.25, ease: MOTION_EASE }}
              style={finePointer ? { x: cutoutX, y: cutoutY } : undefined}
              className="relative"
            >
              {/* Gentle 2-3px Floating Idle */}
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { y: [0, -3, 0] }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <Image
                  src="/images/founder-cutout.webp"
                  alt="Vanu, founder of Pix V Creations, photographing on the beach in Point Pedro, Jaffna"
                  width={1000}
                  height={1000}
                  priority
                  className="w-full h-auto max-h-[420px] sm:max-h-[520px] lg:max-h-[82vh] object-contain object-bottom select-none"
                />

                {/* Subtle Rim-Light Sweep Across Edges (~6s loop) */}
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ x: ["-120%", "140%"] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      repeatDelay: 4,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#EDEFF4]/12 to-transparent skew-x-12 mix-blend-screen"
                  />
                )}
              </motion.div>

              {/* Tiny Viewfinder Corner Brackets & Blinking REC Dot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 sm:inset-6"
              >
                <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#C7CCD6]/55" />
                <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#C7CCD6]/55" />
                <div className="absolute top-1.5 right-3 flex items-center gap-1.5 text-[9px] font-mono tracking-[0.2em] text-[#C7CCD6]/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  <span>REC</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Front Dust Particles */}
          {!prefersReducedMotion &&
            HERO_DUST.filter((d) => d.front).map((d) => (
              <motion.span
                key={d.id}
                aria-hidden="true"
                style={{
                  left: d.left,
                  top: d.top,
                  width: d.size,
                  height: d.size,
                }}
                animate={{ y: [0, -22, 0], opacity: [0.25, 0.75, 0.25] }}
                transition={{
                  duration: d.dur,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute z-20 rounded-full bg-[#EDEFF4]/65"
              />
            ))}
        </div>
      </div>

      {/* Bottom Gradient Mask fading waist seamlessly into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b0b0c] via-[#070C18]/75 to-transparent z-20"
      />
    </section>
  );
}
