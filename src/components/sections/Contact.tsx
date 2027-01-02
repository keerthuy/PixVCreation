"use client";

import React, { useState } from "react";
import {
  CONTACT_CONTENT,
  SITE_CONFIG,
} from "@/data/content";
import type { SiteDataPayload } from "@/lib/site-data";
import { getSupabaseClient, getSupabaseConfigError } from "@/lib/supabase";
import { SplitText } from "@/components/ui/SplitText";
import { LineReveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { getWhatsAppUrl } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error";

const DEFAULT_CONTACT: SiteDataPayload["contact"] = {
  ...CONTACT_CONTENT,
  phoneDisplay: SITE_CONFIG.phoneDisplay,
  phoneDigits: SITE_CONFIG.phoneDigits,
  email: SITE_CONFIG.email,
  locationShort: SITE_CONFIG.locationShort,
};

export function Contact({
  contact = DEFAULT_CONTACT,
}: {
  contact?: SiteDataPayload["contact"];
}) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [shootType, setShootType] = useState("Wedding Photography");
  const [customShootType, setCustomShootType] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const whatsappHref = getWhatsAppUrl(
    contact.phoneDigits,
    SITE_CONFIG.whatsappPrefill
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    // Honeypot bot check
    if (honeypot.trim() !== "") {
      setStatus("success");
      return;
    }

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanLocation = eventLocation.trim();
    const cleanMessage = message.trim();
    const finalShootType =
      shootType === "Other" ? customShootType.trim() : shootType;

    if (
      cleanName.length < 2 ||
      cleanPhone.length < 6 ||
      cleanLocation.length < 2 ||
      (shootType === "Other" && finalShootType.length < 2)
    ) {
      setStatus("error");
      setErrorMsg(
        shootType === "Other" && finalShootType.length < 2
          ? "Please specify the service you are looking for."
          : "Please fill in your name, phone number, and event location."
      );
      return;
    }

    const configError = getSupabaseConfigError();
    if (configError) {
      setStatus("error");
      setErrorMsg("Inquiry form is not configured yet. Please message us on WhatsApp.");
      return;
    }

    const combinedMessage = cleanMessage
      ? `Location: ${cleanLocation}\nNotes: ${cleanMessage}`
      : `Location: ${cleanLocation}`;

    setStatus("submitting");
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.from("inquiries").insert([
        {
          name: cleanName.slice(0, 100),
          phone: cleanPhone.slice(0, 40),
          email: cleanEmail ? cleanEmail.slice(0, 120) : null,
          shoot_type: finalShootType.slice(0, 100),
          preferred_date: preferredDate || null,
          message: combinedMessage.slice(0, 1000),
          status: "new",
        },
      ]);

      if (error) {
        setStatus("error");
        setErrorMsg("Could not send right now. Please message us on WhatsApp!");
        return;
      }

      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setCustomShootType("");
      setPreferredDate("");
      setEventLocation("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Could not send right now. Please message us on WhatsApp!");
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
              {contact.eyebrow}
            </p>
            <SplitText
              as="h2"
              className="font-serif font-normal leading-[1.02] text-text text-[clamp(2.5rem,5.5vw,4.75rem)]"
            >
              {contact.heading}
            </SplitText>
            <p className="text-base text-muted max-w-md leading-relaxed">
              {contact.subtext}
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
                {contact.whatsappLabel}
              </Button>
            </div>

            {/* Direct Details */}
            <div className="pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-1">
                  Phone / WhatsApp
                </p>
                <a
                  href={`tel:${contact.phoneDigits}`}
                  className="text-text hover:text-accent transition-colors"
                >
                  {contact.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-1">
                  Email
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-text hover:text-accent transition-colors break-all"
                >
                  {contact.email}
                </a>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-1">
                  Location
                </p>
                <p className="text-text">{contact.locationShort}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted mb-1">
                  Socials
                </p>
                <div className="flex flex-wrap gap-3">
                  {contact.socials.map((s) => (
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
              {/* Hidden honeypot */}
              <input
                type="text"
                name="company_website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className="block space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    maxLength={100}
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
                    maxLength={40}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 7X XXX XXXX"
                    className="w-full bg-transparent border-b border-line py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className="block space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                    Email (Optional)
                  </span>
                  <input
                    type="email"
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-transparent border-b border-line py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                    Event Date
                  </span>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    style={{ colorScheme: "dark" }}
                    className="w-full bg-bg border-b border-line py-2.5 text-sm text-text focus:border-accent focus:outline-none transition-colors [color-scheme:dark]"
                  />
                </label>
              </div>

              <label className="block space-y-2">
                <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Event Location
                </span>
                <input
                  type="text"
                  required
                  maxLength={150}
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  placeholder="e.g. Point Pedro, Jaffna / Venue Name"
                  className="w-full bg-transparent border-b border-line py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Service / Occasion
                </span>
                <select
                  value={shootType}
                  onChange={(e) => setShootType(e.target.value)}
                  className="w-full bg-bg border-b border-line py-2.5 text-sm text-text focus:border-accent focus:outline-none transition-colors"
                >
                  <option>Wedding Photography</option>
                  <option>Puberty Ceremony Album</option>
                  <option>Birthday / Baby &amp; Kids</option>
                  <option>Maternity / Model Shoot</option>
                  <option>Product Photography</option>
                  <option>Videography</option>
                  <option>Photo Album / Graphic Design / Digital Invite</option>
                  <option value="Other">Other</option>
                </select>
              </label>

              {shootType === "Other" && (
                <label className="block space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                    Specify Your Service
                  </span>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={customShootType}
                    onChange={(e) => setCustomShootType(e.target.value)}
                    placeholder="e.g. Housewarming, Graduation, Drone Reel..."
                    className="w-full bg-transparent border-b border-line py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-accent focus:outline-none transition-colors"
                  />
                </label>
              )}

              <label className="block space-y-2">
                <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Notes (Optional)
                </span>
                <textarea
                  rows={4}
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Optional: tell us what you have in mind for your shoot..."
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
                    {errorMsg || "Could not send right now. Please message us on WhatsApp!"}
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
