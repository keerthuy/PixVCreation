"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ALBUMS_CONTENT, SITE_CONFIG } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { GSAP_DURATION, GSAP_EASE, GSAP_STAGGER } from "@/lib/motion";
import { SplitText } from "@/components/ui/SplitText";
import { ImageReveal, LineReveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { getWhatsAppUrl } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

export function Albums() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const cards = gsap.utils.toArray<HTMLElement>(".album-card");
      gsap.from(cards, {
        y: 44,
        scale: 0.96,
        opacity: 0,
        duration: GSAP_DURATION.reveal,
        ease: GSAP_EASE.expo,
        stagger: GSAP_STAGGER.cards,
        scrollTrigger: {
          trigger: ".album-stack",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="albums"
      data-bg="#161616"
      className="py-24 sm:py-32 lg:py-40 bg-bg-soft overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <LineReveal className="mb-12 sm:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left copy */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.28em] text-accent">
              {ALBUMS_CONTENT.eyebrow}
            </p>
            <SplitText
              as="h2"
              className="font-serif font-normal leading-[1.06] text-text text-[clamp(2.25rem,4.2vw,3.75rem)]"
            >
              {ALBUMS_CONTENT.headline}
            </SplitText>
            <p className="gsap-fade-up text-base leading-relaxed text-muted">
              {ALBUMS_CONTENT.description}
            </p>
            <div className="pt-2">
              <Button
                href={getWhatsAppUrl(
                  SITE_CONFIG.phoneDigits,
                  "Vanakkam Pix V Creations! I would like to ask about your luxury photo albums."
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="md"
              >
                Inquire About Albums
              </Button>
            </div>
          </div>

          {/* Right stacked spreads */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 lg:gap-8 album-stack">
            {ALBUMS_CONTENT.spreads.map((spread, idx) => (
              <div
                key={spread.id}
                className="album-card border border-line bg-bg p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                style={{ zIndex: idx + 1 }}
              >
                <ImageReveal className="lg:col-span-6 aspect-[4/3] w-full border border-line">
                  <Image
                    src={spread.image.src}
                    alt={spread.image.alt}
                    width={spread.image.width}
                    height={spread.image.height}
                    className="w-full h-full object-cover"
                  />
                </ImageReveal>
                <div className="lg:col-span-6 space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-accent">
                    {spread.label}
                  </p>
                  <h3 className="font-serif text-2xl text-text">
                    {spread.title}
                  </h3>
                  <p className="text-sm text-muted">{spread.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
