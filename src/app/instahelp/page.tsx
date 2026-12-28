"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Clock, ShieldCheck } from "lucide-react";
import { SERVICES, getServiceImage } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { formatINR } from "@/lib/utils";

export default function InstaHelpPage() {
  const { currentCity, quickAddService } = useBooking();
  const items = SERVICES.filter((s) => s.categorySlug === "instahelp");

  return (
    <div className="min-h-screen bg-[#faf8f4] pb-20">
      <div className="border-b border-[#e6e2da] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to home
            </Link>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-700">
              InstaHelp by Urban Company
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl text-zinc-950 tracking-tight">
              Trained house help at your door in 15 minutes.
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-600">
              Clear utensils, sweep &amp; mop floors, or fold laundry whenever
              your regular help is away in {currentCity.locality}. Fixed hourly
              pricing, background-verified helpers.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-medium text-zinc-700">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e2da] bg-[#faf8f4] px-3 py-1.5">
                <Clock className="h-3.5 w-3.5 text-blue-600" /> 15 min avg ETA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e2da] bg-[#faf8f4] px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Background verified
              </span>
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#e6e2da] bg-[#f5f2ed]">
            <Image
              src="/images/instahelp-promo.webp"
              alt="InstaHelp trained domestic helper"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              unoptimized
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-6">
        <div className="grid gap-5 md:grid-cols-3">
          {items.map((srv) => (
            <article
              key={srv.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e6e2da] bg-white"
            >
              <div>
                <Link
                  href={`/services/${srv.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden border-b border-[#eee8df] bg-[#f5f2ed]"
                >
                  <Image
                    src={getServiceImage(srv)}
                    alt={srv.title}
                    fill
                    sizes="(min-width: 768px) 31vw, 100vw"
                    unoptimized
                    className="object-cover"
                  />
                </Link>
                <div className="p-5 space-y-2.5">
                  <span className="text-[11px] font-semibold text-emerald-700">
                    {srv.etaLabel} · {srv.durationMins} min
                  </span>
                  <h2 className="font-serif text-xl text-zinc-950">
                    {srv.title}
                  </h2>
                  <ul className="space-y-1.5">
                    {srv.checklist.map((pt, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-zinc-600"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mx-5 flex items-center justify-between border-t border-[#eee8df] py-4">
                <span className="text-lg font-semibold tabular-nums text-zinc-950">
                  {formatINR(srv.price)}
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/services/${srv.slug}`}
                    className="text-xs font-semibold text-zinc-600 hover:text-zinc-950"
                  >
                    Details
                  </Link>
                  <button
                    type="button"
                    onClick={() => quickAddService(srv)}
                    className="inline-flex items-center gap-1 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-600"
                  >
                    Book <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
