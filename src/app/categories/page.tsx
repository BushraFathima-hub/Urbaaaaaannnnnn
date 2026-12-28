"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { CATEGORIES, CITIES, SERVICES, getCategoryImage } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { cn, formatINR } from "@/lib/utils";

export default function CategoriesPage() {
  const { cityIndex, setCityIndex, currentCity, setCustomLocation, showToast } =
    useBooking();

  return (
    <div className="min-h-screen bg-[#faf8f4] pb-20">
      <div className="border-b border-[#e6e2da] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Categories near you
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl text-zinc-950 tracking-tight">
              Every home service, organized.
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-zinc-600">
              Browse all {CATEGORIES.length} service departments and{" "}
              {SERVICES.length} fixed-rate services available across{" "}
              {currentCity.city}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 mr-1">
              <MapPin className="h-3.5 w-3.5" /> City:
            </span>
            {CITIES.map((c, idx) => (
              <button
                key={c.city}
                type="button"
                onClick={() => {
                  setCityIndex(idx);
                  setCustomLocation(null);
                  showToast(`Location set to ${c.locality}, ${c.city}`);
                }}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  idx === cityIndex
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-[#e6e2da] bg-[#faf8f4] text-zinc-700 hover:border-zinc-400"
                )}
              >
                {c.city}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const count = SERVICES.filter(
              (s) => s.categorySlug === cat.slug
            ).length;
            return (
              <Link
                key={cat.slug}
                href={`/services?category=${cat.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#e6e2da] bg-white transition-colors hover:border-zinc-900 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#eee8df] bg-[#f5f2ed]">
                    <Image
                      src={getCategoryImage(cat.slug)}
                      alt={cat.name}
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
                      unoptimized
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {cat.hasNew && (
                      <span className="absolute left-3 top-3 rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-white">
                        New
                      </span>
                    )}
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400">
                      {cat.code}
                    </p>
                    <h2 className="font-serif text-2xl text-zinc-950">
                      {cat.name}
                    </h2>
                    <p className="text-xs leading-relaxed text-zinc-600">
                      {cat.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="mx-5 flex items-center justify-between border-t border-[#eee8df] py-3.5 text-xs">
                  <span className="text-zinc-600 tabular-nums">
                    From{" "}
                    <strong className="text-zinc-950">
                      {formatINR(cat.startingPrice)}
                    </strong>{" "}
                    · {count} services · {cat.etaLabel}
                  </span>
                  <ArrowRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-950" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
