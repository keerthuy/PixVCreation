"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

export type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  src: string;
};

const DETERMINISTIC_ROTATIONS = [-6, 4, -4, 7, -8, 5];

export const AnimatedTestimonials = ({
  testimonials,
  autoplay = false,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
}) => {
  const [active, setActive] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const handlePrev = useCallback(() => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  const isActive = (index: number) => index === active;

  useEffect(() => {
    if (autoplay && !prefersReducedMotion) {
      const interval = setInterval(handleNext, 5000);
      return () => clearInterval(interval);
    }
  }, [autoplay, prefersReducedMotion, handleNext]);

  const getRotate = (index: number) =>
    prefersReducedMotion
      ? 0
      : DETERMINISTIC_ROTATIONS[index % DETERMINISTIC_ROTATIONS.length];

  return (
    <div className="mx-auto max-w-md px-4 py-12 font-sans antialiased md:max-w-6xl md:px-8 lg:px-12">
      <div className="relative grid grid-cols-1 gap-16 md:grid-cols-2 items-center">
        <div>
          <div className="relative h-96 sm:h-[440px] w-full">
            <AnimatePresence>
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.src + index}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.9,
                          z: -100,
                          rotate: getRotate(index),
                        }
                  }
                  animate={
                    prefersReducedMotion
                      ? {
                          opacity: isActive(index) ? 1 : 0,
                          zIndex: isActive(index) ? 40 : 1,
                        }
                      : {
                          opacity: isActive(index) ? 1 : 0.7,
                          scale: isActive(index) ? 1 : 0.95,
                          z: isActive(index) ? 0 : -100,
                          rotate: isActive(index) ? 0 : getRotate(index),
                          zIndex: isActive(index)
                            ? 40
                            : testimonials.length + 2 - index,
                          y: isActive(index) ? [0, -80, 0] : 0,
                        }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.9,
                          z: 100,
                          rotate: getRotate(index),
                        }
                  }
                  transition={{
                    duration: 0.4,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 origin-bottom"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={testimonial.src}
                    alt={testimonial.name}
                    width={500}
                    height={500}
                    draggable={false}
                    className="h-full w-full rounded-3xl object-cover object-top"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex flex-col justify-between py-4">
          <motion.div
            key={active}
            initial={prefersReducedMotion ? { opacity: 0 } : { y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: -20, opacity: 0 }}
            transition={{
              duration: 0.2,
              ease: "easeInOut",
            }}
          >
            <h3 className="text-3xl sm:text-4xl font-bold text-[#fff6e5]">
              {testimonials[active].name}
            </h3>
            <p className="mt-1 text-sm sm:text-base text-[#f3cfa4]">
              {testimonials[active].designation}
            </p>
            <motion.p className="mt-8 text-lg sm:text-xl leading-relaxed text-[#cfc6b8]">
              {testimonials[active].quote.split(" ").map((word, index) => (
                <motion.span
                  key={index}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : {
                          filter: "blur(10px)",
                          opacity: 0,
                          y: 5,
                        }
                  }
                  animate={{
                    filter: "blur(0px)",
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: "easeInOut",
                    delay: prefersReducedMotion ? 0 : 0.02 * index,
                  }}
                  className="inline-block"
                >
                  {word}&nbsp;
                </motion.span>
              ))}
            </motion.p>
          </motion.div>
          <div className="flex gap-4 pt-12 md:pt-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous service"
              className="group/button flex h-11 w-11 items-center justify-center rounded-full bg-neutral-800 border border-white/10 hover:border-amber-400 cursor-pointer"
            >
              <IconArrowLeft className="h-5 w-5 text-neutral-300 transition-transform duration-300 group-hover/button:rotate-12" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next service"
              className="group/button flex h-11 w-11 items-center justify-center rounded-full bg-neutral-800 border border-white/10 hover:border-amber-400 cursor-pointer"
            >
              <IconArrowRight className="h-5 w-5 text-neutral-300 transition-transform duration-300 group-hover/button:-rotate-12" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
