"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
import { SERVICES, getServiceImage } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { formatINR } from "@/lib/utils";

const NATIVE_IDS = [
  "srv-native-ro",
  "srv-home-security",
  "srv-native-air-conditioner",
  "srv-smart-home",
];

export default function NativePage() {
  const { quickAddService } = useBooking();

  const products = NATIVE_IDS.map((id) => SERVICES.find((s) => s.id === id)).filter(
    (s): s is NonNullable<typeof s> => Boolean(s)
  );

  return (
    <div className="min-h-screen bg-[#faf8f4] pb-20">
      <div className="border-b border-[#e6e2da] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            UC Native Smart Hardware
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-zinc-950 tracking-tight">
            Designed in-house. Installed same day.
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-zinc-600">
            Smart water purifiers, biometric door locks, air conditioners, and
            retrofit automation backed by transparent warranties and trained
            Urban Company specialists.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-8">
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((srv) => (
            <article
              key={srv.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e6e2da] bg-white"
            >
              <div>
                <Link
                  href={`/services/${srv.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#eee8df] bg-[#f5f2ed]"
                >
                  <Image
                    src={getServiceImage(srv)}
                    alt={srv.title}
                    fill
                    sizes="(min-width: 768px) 46vw, 100vw"
                    unoptimized
                    className="object-cover"
                  />
                </Link>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-500">
                    <span>{srv.code}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {srv.warrantyDays}-day cover
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl text-zinc-950">
                    {srv.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-zinc-600">
                    {srv.description}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {srv.checklist.slice(0, 3).map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-zinc-700"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mx-6 flex items-center justify-between border-t border-[#eee8df] py-4">
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span className="text-xl font-semibold text-zinc-950">
                    {formatINR(srv.price)}
                  </span>
                  {srv.originalPrice && (
                    <span className="text-xs line-through text-zinc-400">
                      {formatINR(srv.originalPrice)}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2.5">
                  <Link
                    href={`/services/${srv.slug}`}
                    className="rounded-xl border border-[#e6e2da] px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:border-zinc-900"
                  >
                    Specs
                  </Link>
                  <button
                    type="button"
                    onClick={() => quickAddService(srv)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600 transition-colors"
                  >
                    Add · Install <ArrowRight className="h-3.5 w-3.5" />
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
