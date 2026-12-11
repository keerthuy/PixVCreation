"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  FORM_ENDPOINT,
  GOOGLE_REVIEW_URL,
  TESTIMONIALS_CONTENT,
  TestimonialItem,
} from "@/data/content";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { SplitText } from "@/components/ui/SplitText";
import { LineReveal } from "@/components/ui/Reveal";

interface ReviewEntry extends TestimonialItem {
  rating?: number;
}

const STORAGE_KEY = "pixv_client_reviews";

export function Testimonials() {
  const [reviews, setReviews] = useState<ReviewEntry[]>(
    TESTIMONIALS_CONTENT.items.map((item) => ({ ...item, rating: 5 }))
  );
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  // Review submission form state
  const [name, setName] = useState("");
  const [occasion, setOccasion] = useState("Wedding & Photography");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [quote, setQuote] = useState("");
  const [lastSubmittedQuote, setLastSubmittedQuote] = useState("");
  const [copiedForGoogle, setCopiedForGoogle] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw) as ReviewEntry[];
          if (Array.isArray(saved) && saved.length > 0) {
            setReviews([
              ...saved,
              ...TESTIMONIALS_CONTENT.items.map((item) => ({
                ...item,
                rating: 5,
              })),
            ]);
          }
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const current = reviews[active] ?? reviews[0];

  const avgRating = (
    reviews.reduce((sum, r) => sum + (r.rating ?? 5), 0) / reviews.length
  ).toFixed(1);

  const prev = () => {
    setDirection(-1);
    setActive((i) => (i - 1 + reviews.length) % reviews.length);
  };

  const next = () => {
    setDirection(1);
    setActive((i) => (i + 1) % reviews.length);
  };

  const handleReviewSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;

    const newReview: ReviewEntry = {
      id: `user-${Date.now()}`,
      quote: quote.trim(),
      client: name.trim(),
      occasion: occasion.trim() || "Client Shoot",
      rating,
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    setDirection(1);
    setActive(0);

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as ReviewEntry[]) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([newReview, ...existing]));
    } catch {
      // Ignore storage errors
    }

    if (FORM_ENDPOINT) {
      try {
        await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            type: "Website Client Review",
            name: newReview.client,
            occasion: newReview.occasion,
            rating: newReview.rating,
            review: newReview.quote,
          }),
        });
      } catch {
        // Non-blocking
      }
    }

    setLastSubmittedQuote(newReview.quote);
    setCopiedForGoogle(false);
    setName("");
    setQuote("");
    setRating(5);
    setSubmitted(true);
  };

  return (
    <section
      id="testimonials"
      data-bg="#0b0b0c"
      className="py-24 sm:py-32 lg:py-36 bg-[#0b0b0c]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <LineReveal className="mb-12 sm:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Live Reviews Slider + Google Maps Review Link */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.28em] text-amber-400">
                  {TESTIMONIALS_CONTENT.eyebrow}
                </p>
                <SplitText
                  as="h2"
                  className="font-sans font-medium tracking-[-0.03em] text-[#ede8df] text-[clamp(2rem,3.8vw,3.25rem)]"
                >
                  {TESTIMONIALS_CONTENT.heading}
                </SplitText>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-mono text-amber-300">
                <span>★ {avgRating}</span>
                <span className="text-white/30">·</span>
                <span>{reviews.length} Reviews</span>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#141416] p-7 sm:p-10 min-h-[240px] flex flex-col justify-between">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: direction * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -24 }}
                  transition={{
                    duration: MOTION_DURATION.fast,
                    ease: MOTION_EASE,
                  }}
                  className="space-y-5"
                >
                  <div
                    className="flex items-center gap-1 text-amber-400 text-sm"
                    aria-label={`${current.rating ?? 5} out of 5 stars`}
                  >
                    {Array.from({ length: current.rating ?? 5 }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>

                  <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-3xl leading-snug text-[#ede8df]">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>

                  <div className="pt-2">
                    <p className="text-sm font-medium tracking-wider text-[#ede8df]">
                      {current.client}
                    </p>
                    <p className="text-xs uppercase tracking-[0.2em] text-amber-400 mt-0.5">
                      {current.occasion}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 mt-6 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous review"
                    className="rounded-full px-4 py-1.5 border border-white/15 text-xs uppercase tracking-[0.18em] text-[#9a948a] hover:text-amber-300 hover:border-amber-400 transition-colors cursor-pointer"
                    data-cursor="pointer"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next review"
                    className="rounded-full px-4 py-1.5 border border-white/15 text-xs uppercase tracking-[0.18em] text-[#9a948a] hover:text-amber-300 hover:border-amber-400 transition-colors cursor-pointer"
                    data-cursor="pointer"
                  >
                    Next
                  </button>
                </div>

                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium uppercase tracking-[0.18em] text-amber-400 hover:text-amber-300 underline underline-offset-4"
                  data-cursor="pointer"
                >
                  View &amp; Rate on Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Right: Share Your Review / Feedback Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleReviewSubmit}
              className="rounded-3xl border border-white/10 bg-[#141416] p-6 sm:p-8 space-y-5"
            >
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-amber-400">
                  Feedback
                </p>
                <h3 className="font-sans text-xl font-medium text-[#ede8df] mt-1">
                  Share Your Experience
                </h3>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#9a948a]">
                    Your Rating
                  </span>
                  <span className="text-xs font-mono text-amber-400">
                    {hoverRating ?? rating} / 5 Stars
                  </span>
                </div>
                <div
                  className="flex items-center gap-2"
                  onMouseLeave={() => setHoverRating(null)}
                >
                  {[1, 2, 3, 4, 5].map((star) => {
                    const activeStar = star <= (hoverRating ?? rating);
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        aria-label={`Rate ${star} stars`}
                        className={`text-2xl leading-none transition-transform hover:scale-110 cursor-pointer ${
                          activeStar ? "text-amber-400" : "text-white/20"
                        }`}
                      >
                        ★
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block space-y-1.5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#9a948a]">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Anujan & Family"
                  className="w-full bg-transparent border-b border-white/15 py-2 text-sm text-[#ede8df] placeholder:text-[#9a948a]/50 focus:border-amber-400 focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#9a948a]">
                  Event / Shoot Type
                </span>
                <input
                  type="text"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  placeholder="Wedding, Birthday, Model Shoot..."
                  className="w-full bg-transparent border-b border-white/15 py-2 text-sm text-[#ede8df] placeholder:text-[#9a948a]/50 focus:border-amber-400 focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#9a948a]">
                  Your Review
                </span>
                <textarea
                  rows={3}
                  required
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Tell others about working with Pix V Creations..."
                  className="w-full bg-transparent border-b border-white/15 py-2 text-sm text-[#ede8df] placeholder:text-[#9a948a]/50 focus:border-amber-400 focus:outline-none resize-none"
                />
              </label>

              <div className="pt-2 flex flex-col gap-3">
                <button
                  type="submit"
                  className="w-full rounded-full bg-amber-500 hover:bg-amber-400 text-[#0b0b0c] py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                  data-cursor="pointer"
                >
                  Submit Website Review
                </button>

                {submitted && (
                  <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-[#ede8df] space-y-2">
                    <p>
                      Thank you! Your review is now live on the website. Tap
                      below to copy your text and paste it on our Google Maps
                      page:
                    </p>
                    <a
                      href={GOOGLE_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        if (lastSubmittedQuote && navigator.clipboard) {
                          navigator.clipboard
                            .writeText(lastSubmittedQuote)
                            .then(() => setCopiedForGoogle(true))
                            .catch(() => {});
                        }
                      }}
                      className="inline-block font-semibold text-amber-300 underline underline-offset-4"
                    >
                      {copiedForGoogle
                        ? "Copied! Opening Google Maps →"
                        : "Copy Review & Open Google Maps →"}
                    </a>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
