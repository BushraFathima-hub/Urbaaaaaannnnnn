"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail, Phone } from "lucide-react";
import { FaqAccordionSection } from "@/components/faq-accordion-section";

const HELP_FAQS = [
  {
    q: "How do I reschedule or cancel a booking?",
    a: "Open My Bookings, choose the active visit, and pick a new arrival window. Rescheduling up to 2 hours before the slot is free.",
  },
  {
    q: "How does the 30-day warranty work?",
    a: "Eligible repairs and services include a warranty period listed on each service page. Request a free re-visit directly from your booking card.",
  },
  {
    q: "Are spare parts included in the visit fee?",
    a: "Standard tools and consumables are included. Replacement parts follow fixed upfront rate cards shown before you approve any extra work.",
  },
  {
    q: "How can I reach the helpline directly?",
    a: "Call 1800-123-4567 daily between 7 AM and 10 PM, or email care@urbancompany.com for booking or warranty support.",
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#faf8f4] pb-20">
      <div className="border-b border-[#e6e2da] bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Contact Us &amp; Help Center
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-zinc-950">
            We&apos;re here every day, 7 AM to 10 PM.
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-zinc-600">
            Reach our concierge desk for booking help, reschedules, warranty
            claims, or Native hardware support.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 grid gap-6 md:grid-cols-12 items-start">
        <div className="md:col-span-5 space-y-4">
          <a
            href="tel:18001234567"
            className="flex items-start gap-3 rounded-2xl border border-[#e6e2da] bg-white p-5 hover:border-zinc-950 transition-colors"
          >
            <Phone className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Toll-free helpline
              </div>
              <div className="mt-1 text-lg font-semibold text-zinc-950 tabular-nums">
                1800-123-4567
              </div>
              <div className="text-xs text-zinc-500">Daily · 7 AM – 10 PM</div>
            </div>
          </a>

          <a
            href="mailto:care@urbancompany.com"
            className="flex items-start gap-3 rounded-2xl border border-[#e6e2da] bg-white p-5 hover:border-zinc-950 transition-colors"
          >
            <Mail className="h-5 w-5 text-emerald-600 mt-0.5 shrink-0" />
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Support desk email
              </div>
              <div className="mt-1 text-sm font-semibold text-zinc-950">
                care@urbancompany.com
              </div>
              <div className="text-xs text-zinc-500">Replies within 2 hours</div>
            </div>
          </a>
        </div>

        <div className="md:col-span-7 rounded-2xl border border-[#e6e2da] bg-white p-6">
          {sent ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
              <h2 className="font-serif text-2xl text-zinc-950">Message sent</h2>
              <p className="text-xs text-zinc-600">
                Our support desk will reply to {email || "you"} shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setMessage("");
                }}
                className="rounded-xl border border-[#e6e2da] px-4 py-2 text-xs font-semibold text-zinc-800 hover:border-zinc-900"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl text-zinc-950">
                Write to our support desk
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-xl border border-[#e6e2da] px-3.5 py-2.5 text-sm outline-none focus:border-zinc-950"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="rounded-xl border border-[#e6e2da] px-3.5 py-2.5 text-sm outline-none focus:border-zinc-950"
                />
              </div>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help with your booking or service?"
                className="w-full rounded-xl border border-[#e6e2da] px-3.5 py-2.5 text-sm outline-none focus:border-zinc-950 resize-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>

      <FaqAccordionSection
        title="Common help questions"
        subtitle="Quick answers before calling our helpline."
        faqs={HELP_FAQS}
      />
    </div>
  );
}
