"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  GOOGLE_REVIEW_URL,
  TESTIMONIALS_CONTENT,
} from "@/data/content";
import type { ReviewWithRating } from "@/lib/site-data";
import { getSupabaseClient, getSupabaseConfigError } from "@/lib/supabase";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { SplitText } from "@/components/ui/SplitText";
import { LineReveal } from "@/components/ui/Reveal";

const DEFAULT_REVIEWS: ReviewWithRating[] = TESTIMONIALS_CONTENT.items.map(
  (item) => ({ ...item, rating: 5 })
);

export function Testimonials({
  initialReviews = DEFAULT_REVIEWS,
}: {
  initialReviews?: ReviewWithRating[];
}) {
  const reviews = initialReviews.length > 0 ? initialReviews : DEFAULT_REVIEWS;
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || reviews.length <= 1) return;
    const timer = setInterval(() => {
      if (document.visibilityState === "hidden") return;
      setDirection(1);
      setActive((i) => (i + 1) % reviews.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isPaused, reviews.length]);

  // Review submission form state
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [quote, setQuote] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [lastSubmittedQuote, setLastSubmittedQuote] = useState("");
  const [copiedForGoogle, setCopiedForGoogle] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
    setErrorMsg("");

    if (honeypot.trim() !== "") {
      setSubmitted(true);
      return;
    }

    const cleanName = name.trim();
    const cleanQuote = quote.trim();
    if (cleanName.length < 2 || cleanQuote.length < 5) {
      setErrorMsg("Please enter your name and a short review.");
      return;
    }

    const configError = getSupabaseConfigError();
    if (configError) {
      setErrorMsg("Review submission is not configured yet.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.from("reviews").insert([
        {
          name: cleanName.slice(0, 80),
          rating,
          message: cleanQuote.slice(0, 600),
          status: "waiting",
        },
      ]);

      if (error) {
        setErrorMsg("Could not submit right now. Please try again shortly.");
        setSubmitting(false);
        return;
      }

      setLastSubmittedQuote(cleanQuote);
      setCopiedForGoogle(false);
      setName("");
      setQuote("");
      setRating(5);
      setSubmitted(true);
    } catch {
      setErrorMsg("Could not submit right now. Please try again shortly.");
    } finally {
      setSubmitting(false);
    }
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

            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="rounded-3xl border border-white/10 bg-[#141416] p-7 sm:p-10 min-h-[240px] flex flex-col justify-between"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * 28, filter: "blur(6px)" }
                  }
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -28, filter: "blur(6px)" }
                  }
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
                    <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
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
              {/* Hidden honeypot */}
              <input
                type="text"
                name="website_url"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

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
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Anujan & Family"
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
                  maxLength={600}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Tell others about working with Pix V Creations..."
                  className="w-full bg-transparent border-b border-white/15 py-2 text-sm text-[#ede8df] placeholder:text-[#9a948a]/50 focus:border-amber-400 focus:outline-none resize-none"
                />
              </label>

              <div className="pt-2 flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-[#0b0b0c] py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                  data-cursor="pointer"
                >
                  {submitting ? "Submitting..." : "Submit"}
                </button>

                {errorMsg && (
                  <p className="text-xs text-red-400">{errorMsg}</p>
                )}

                {submitted && (
                  <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-[#ede8df] space-y-2">
                    <p>
                      Thank you! Your review has been submitted for approval.
                      Tap below to copy your text and post it on our Google Maps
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
