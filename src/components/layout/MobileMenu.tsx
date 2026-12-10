"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/content";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from "@/lib/motion";
import { getWhatsAppUrl } from "@/lib/utils";
import { useSmoothScroll } from "./SmoothScroll";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { pause, resume, scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!isOpen) return;
    pause();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      resume();
    };
  }, [isOpen, onClose, pause, resume]);

  const handleSelect = (href: string) => {
    onClose();
    setTimeout(() => scrollTo(href), 220);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
          className="fixed inset-0 z-30 bg-bg pt-24 pb-10 px-6 flex flex-col justify-between md:hidden"
        >
          <nav className="flex flex-col gap-5 mt-6">
            {NAV_ITEMS.map((item, idx) => (
              <motion.a
                key={item.href}
                href={item.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{
                  duration: MOTION_DURATION.fast,
                  delay: 0.1 + idx * MOTION_STAGGER.tight,
                  ease: MOTION_EASE,
                }}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.href);
                }}
                className="flex items-baseline justify-between border-b border-line pb-4 text-3xl font-serif text-text hover:text-accent transition-colors"
              >
                <span>{item.label}</span>
                <span className="text-xs font-sans tracking-[0.2em] text-muted">
                  0{idx + 1}
                </span>
              </motion.a>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.fast,
              delay: 0.3,
              ease: MOTION_EASE,
            }}
            className="space-y-4 border-t border-line pt-6"
          >
            <a
              href={getWhatsAppUrl(
                SITE_CONFIG.phoneDigits,
                SITE_CONFIG.whatsappPrefill
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-3.5 bg-accent text-bg text-xs uppercase tracking-[0.22em] font-medium"
            >
              Chat on WhatsApp
            </a>
            <div className="flex items-center justify-between text-xs text-muted">
              <span>{SITE_CONFIG.phoneDisplay}</span>
              <span>{SITE_CONFIG.locationShort}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
