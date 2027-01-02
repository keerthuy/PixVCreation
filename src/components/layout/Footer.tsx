"use client";

import React from "react";
import { motion } from "motion/react";
import { CONTACT_CONTENT, SITE_CONFIG, SocialLink } from "@/data/content";
import { MOTION_EASE } from "@/lib/motion";
import { getWhatsAppUrl } from "@/lib/utils";
import { useSmoothScroll } from "./SmoothScroll";

export function Footer({
  socials = CONTACT_CONTENT.socials,
}: {
  socials?: SocialLink[];
}) {
  const { scrollTo, prefersReducedMotion } = useSmoothScroll();
  const waHref = getWhatsAppUrl(
    SITE_CONFIG.phoneDigits,
    SITE_CONFIG.whatsappPrefill
  );

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0b0b0c] pt-24 pb-12 sm:pt-32 sm:pb-16">
      {/* Glowing Amber/Orange Horizon Arc rising from the bottom */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { y: 80, opacity: 0.4 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.0, ease: MOTION_EASE }}
        className="pointer-events-none absolute -bottom-44 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-[100%] bg-gradient-to-t from-amber-500/35 via-orange-500/15 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 left-1/2 -translate-x-1/2 w-[1100px] h-[360px] rounded-[100%] border-t border-amber-400/35"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Footer Horizon CTA */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-6">
          <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
            {SITE_CONFIG.locationShort}
          </p>
          <h2 className="font-sans font-medium tracking-[-0.03em] text-[#ede8df] text-[clamp(2rem,4.5vw,3.5rem)]">
            Ready to Capture Your Story?
          </h2>
          <div>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-[#0b0b0c] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] shadow-[0_0_40px_rgba(245,158,11,0.35)] transition-colors"
              data-cursor="pointer"
            >
              Book a shoot
            </a>
          </div>
        </div>

        {/* Bottom Meta Row */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-sans text-lg font-medium text-[#ede8df]">
              {SITE_CONFIG.name}
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-[#9a948a] mt-1">
              {SITE_CONFIG.tagline} · {SITE_CONFIG.locationShort}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.2em] text-[#9a948a] hover:text-amber-400 transition-colors"
                data-cursor="pointer"
              >
                {social.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
            <p className="text-xs text-[#9a948a] tracking-wider">
              {SITE_CONFIG.copyright}
            </p>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              aria-label="Back to top"
              className="rounded-full px-4 py-1.5 border border-white/15 text-xs uppercase tracking-[0.2em] text-[#ede8df] hover:border-amber-400 hover:text-amber-400 transition-colors cursor-pointer"
              data-cursor="pointer"
            >
              Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
