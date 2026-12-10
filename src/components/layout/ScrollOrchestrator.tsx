"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { GSAP_DURATION, GSAP_EASE } from "@/lib/motion";
import { useSmoothScroll } from "./SmoothScroll";

export function ScrollOrchestrator() {
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const fadeEls = gsap.utils.toArray<HTMLElement>(".gsap-fade-up");
      fadeEls.forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: GSAP_DURATION.reveal,
          ease: GSAP_EASE.out,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      const bgSections = gsap.utils.toArray<HTMLElement>("section[data-bg]");
      bgSections.forEach((sec) => {
        const bg = sec.dataset.bg;
        if (!bg) return;
        gsap.to(sec, {
          backgroundColor: bg,
          duration: GSAP_DURATION.bgTransition,
          ease: GSAP_EASE.out,
          scrollTrigger: {
            trigger: sec,
            start: "top 65%",
            end: "bottom 35%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { dependencies: [prefersReducedMotion] }
  );

  return null;
}
