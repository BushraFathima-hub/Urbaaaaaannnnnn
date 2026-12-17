"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqAccordionSection({
  id = "faq-stage",
  title = "A few helpful answers",
  subtitle = "The details that make booking a home service feel simple.",
  eyebrow = "Home services in Bangalore",
  overview = "Book salon and spa, cleaning, appliance repair, electricians, plumbers, carpenters, painting and more. Trained professionals come to your home at a time you choose, with secure payment and support when you need it.",
  trustLabel = "Verified professionals · Clear pricing",
  ctaHref = "/services",
  ctaLabel = "Explore services",
  faqs,
}: {
  id?: string;
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  overview?: string;
  trustLabel?: string;
  ctaHref?: string;
  ctaLabel?: string;
  faqs: FaqItem[];
}) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section
      id={id}
      className="scroll-mt-20 border-t border-[#e8dfd5] bg-[#faf8f5] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            <h2 className="font-sans text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              {title}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600">
              {subtitle}
            </p>
          </div>
          <Link
            href={ctaHref}
            className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-800 transition hover:border-zinc-950 hover:text-zinc-950"
          >
            {ctaLabel}{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(250px,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
          <div className="rounded-2xl border border-[#e8dfd5] bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
              {eyebrow}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              {overview}
            </p>
            <div className="mt-5 flex items-center gap-3 border-t border-zinc-100 pt-4 text-xs text-zinc-600">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{trustLabel}</span>
            </div>
          </div>

          <div className="divide-y divide-zinc-200 rounded-2xl border border-[#e8dfd5] bg-white px-4 sm:px-6">
            {faqs.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    id={`${id}-question-${idx}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-answer-${idx}`}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold leading-relaxed text-zinc-900 sm:text-base">
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-all duration-200",
                        isOpen && "rotate-45 border-zinc-950 bg-zinc-950 text-white"
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    id={`${id}-answer-${idx}`}
                    role="region"
                    aria-labelledby={`${id}-question-${idx}`}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl pb-4 pr-10 text-sm leading-relaxed text-zinc-600">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
