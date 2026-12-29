"use client";

import React from "react";
import { BENTO_SERVICES, BentoServiceItem } from "@/data/content";
import { RevealText } from "@/components/ui/RevealText";
import { LineReveal } from "@/components/ui/Reveal";
import {
  AnimatedTestimonials,
  type Testimonial,
} from "@/components/ui/animated-testimonials";

const SERVICE_IMAGES: Record<string, string> = {
  "bento-photo": "/images/wedding-1.jpg",
  "bento-video": "/images/videography-common.jpg",
  "bento-drone": "/images/temple-1.jpg",
  "bento-gimbal": "/images/puberty-4.jpg",
  "bento-events": "/images/product-common.jpg",
};

export function ServicesBento({
  items = BENTO_SERVICES,
}: {
  items?: BentoServiceItem[];
}) {
  const serviceSlides: Testimonial[] = items.map((item) => ({
    name: item.title,
    designation: item.tag || "Studio Service",
    quote: item.description,
    src:
      item.posterUrl?.trim() ||
      SERVICE_IMAGES[item.id] ||
      "/images/wedding-1.jpg",
  }));

  return (
    <section
      id="services"
      data-bg="#0b0b0c"
      className="relative py-24 sm:py-32 lg:py-36 bg-[#0b0b0c] overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <LineReveal className="mb-12 sm:mb-16" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
              Studio Capabilities
            </p>
            <RevealText
              as="h2"
              mode="scrub"
              className="font-sans font-medium tracking-[-0.03em] leading-[1.05] text-[#ede8df] text-[clamp(2.25rem,4.5vw,4rem)]"
            >
              Crafted for Every Frame
            </RevealText>
          </div>
          <p className="text-sm text-[#9a948a] max-w-sm">
            Use the arrows to step through our studio services.
          </p>
        </div>

        <AnimatedTestimonials testimonials={serviceSlides} autoplay />
      </div>
    </section>
  );
}
