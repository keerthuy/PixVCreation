"use client";

import React, { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/content";
import { MOTION_EASE } from "@/lib/motion";
import { useSmoothScroll } from "./SmoothScroll";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollTo, prefersReducedMotion } = useSmoothScroll();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (prefersReducedMotion) return;
    setScrolled(latest > 48);
  });

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <>
      <div className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 flex justify-center pointer-events-none">
        <motion.header
          animate={{
            scale: scrolled ? 0.96 : 1,
            paddingTop: scrolled ? "0.55rem" : "0.75rem",
            paddingBottom: scrolled ? "0.55rem" : "0.75rem",
          }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="pointer-events-auto w-full max-w-4xl rounded-full border border-white/12 bg-[#0b0b0c]/75 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)] px-5 sm:px-7 flex items-center justify-between gap-4"
        >
          {/* Brand */}
          <a
            href="#hero"
            onClick={(e) => handleNav(e, "#hero")}
            className="flex items-center gap-2.5 group"
            data-cursor="pointer"
          >
            <Image
              src="/images/pixv-logo-brand.png"
              alt=""
              width={378}
              height={413}
              className="h-9 w-9 shrink-0 object-contain"
            />
            <span className="font-sans text-sm sm:text-base font-medium tracking-[-0.02em] text-[#ede8df] group-hover:text-amber-300 transition-colors">
              {SITE_CONFIG.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className="text-xs font-medium tracking-wide text-[#9a948a] hover:text-[#ede8df] transition-colors"
                data-cursor="pointer"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNav(e, "#contact")}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-amber-500/90 hover:bg-amber-400 text-[#0b0b0c] px-4 py-1.5 text-xs font-semibold tracking-tight transition-colors"
              data-cursor="pointer"
            >
              Book a shoot
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="md:hidden relative w-9 h-9 rounded-full flex flex-col items-center justify-center gap-1.5 border border-white/15 text-[#ede8df] cursor-pointer"
            >
              <motion.span
                animate={{
                  y: menuOpen ? 3.5 : 0,
                  rotate: menuOpen ? 45 : 0,
                }}
                transition={{ duration: 0.25, ease: MOTION_EASE }}
                className="block w-4 h-px bg-current"
              />
              <motion.span
                animate={{
                  y: menuOpen ? -3.5 : 0,
                  rotate: menuOpen ? -45 : 0,
                }}
                transition={{ duration: 0.25, ease: MOTION_EASE }}
                className="block w-4 h-px bg-current"
              />
            </button>
          </div>
        </motion.header>
      </div>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
