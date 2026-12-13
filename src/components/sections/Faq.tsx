"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FAQ_ITEMS, FaqItem } from "@/data/content";
import { MOTION_EASE } from "@/lib/motion";

export function Faq({ items = FAQ_ITEMS }: { items?: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="py-24 sm:py-32 bg-[#0b0b0c] border-t border-white/10"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-12 space-y-3">
          <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
            Questions
          </p>
          <h2 className="font-sans font-medium tracking-[-0.03em] text-[#ede8df] text-[clamp(2rem,4vw,3.25rem)]">
            Frequently Asked
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-sans text-base sm:text-lg font-medium text-[#ede8df] group-hover:text-amber-300 transition-colors">
                    {item.question}
                  </span>
                  <motion.svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: MOTION_EASE }}
                    className="w-5 h-5 text-amber-400 shrink-0"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </motion.svg>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: MOTION_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-sm leading-relaxed text-[#9a948a]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
