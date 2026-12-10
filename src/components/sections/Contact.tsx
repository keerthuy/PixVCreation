"use client";

import React, { useState } from "react";
import {
  CONTACT_CONTENT,
  FORM_ENDPOINT,
  SITE_CONFIG,
} from "@/data/content";
import { SplitText } from "@/components/ui/SplitText";
import { LineReveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { getWhatsAppUrl } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error" | "unconfigured";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Wedding Photography");
  const [message, setMessage] = useState("");

  const whatsappHref = getWhatsAppUrl(
    SITE_CONFIG.phoneDigits,
    SITE_CONFIG.whatsappPrefill
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!FORM_ENDPOINT) {
      // [TODO: Set NEXT_PUBLIC_FORM_ENDPOINT in .env.local to enable form submissions]
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, phone, service, message }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setPhone("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      data-bg="#161616"
      className="py-24 sm:py-32 lg:py-40 bg-bg-soft"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <LineReveal className="mb-12 sm:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Left column: Heading & Direct Contact */}
          <div className="lg:col-span-6 space-y-8">
            <p className="text-xs uppercase tracking-[0.28em] text-accent">
              {CONTACT_CONTENT.eyebrow}
            </p>
            <SplitText
              as="h2"
              className="font-serif font-normal leading-[1.02] text-text text-[clamp(2.5rem,5.5vw,4.75rem)]"
            >
              {CONTACT_CONTENT.heading}
            </SplitText>
            <p className="text-base text-muted max-w-md leading-relaxed">
              {CONTACT_CONTENT.subtext}
            </p>

            {/* Prominent WhatsApp CTA */}
            <div>
              <Button
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                {CONTACT_CONTENT.whatsappLabel}
              </Button>
            </div>

            {/* Direct Details (no street address or opening hours per spec) */}
            <div className="pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-1">
                  Phone / WhatsApp
                </p>
                <a
                  href={`tel:${SITE_CONFIG.phoneDigits}`}
                  className="text-text hover:text-accent transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-1">
                  Email
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-text hover:text-accent transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-1">
                  Location
                </p>
                <p className="text-text">Point Pedro | Jaffna</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-1">
                  Socials
                </p>
                <div className="flex flex-wrap gap-3">
                  {CONTACT_CONTENT.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text hover:text-accent transition-colors underline underline-offset-4 decoration-line"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Client-side Inquiry Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="border border-line bg-bg p-6 sm:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className="block space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik / Family"
                    className="w-full bg-transparent border-b border-line py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                    Phone / WhatsApp
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 7X XXX XXXX"
                    className="w-full bg-transparent border-b border-line py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
                  />
                </label>
              </div>

              <label className="block space-y-2">
                <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Service / Occasion
                </span>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-bg border-b border-line py-2.5 text-sm text-text focus:border-accent focus:outline-none transition-colors"
                >
                  <option>Wedding Photography</option>
                  <option>Puberty Ceremony Album</option>
                  <option>Birthday / Baby &amp; Kids</option>
                  <option>Maternity / Model Shoot</option>
                  <option>Product Photography</option>
                  <option>Videography</option>
                  <option>Photo Album / Graphic Design / Digital Invite</option>
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Event Date, Location &amp; Notes
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your event date, venue in Jaffna or Sri Lanka, and what you have in mind..."
                  className="w-full bg-transparent border-b border-line py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors resize-none"
                />
              </label>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <Button
                  type="submit"
                  variant="outline"
                  size="md"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? "Sending..." : "Send Inquiry"}
                </Button>

                {status === "success" && (
                  <p className="text-xs text-accent">
                    Thank you! We received your inquiry and will reply soon.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-xs text-red-400">
                    Could not send right now. Please message us on WhatsApp!
                  </p>
                )}
                {status === "unconfigured" && (
                  <p className="text-xs text-muted">
                    Form endpoint not set yet — please use{" "}
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline"
                    >
                      WhatsApp
                    </a>{" "}
                    directly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
