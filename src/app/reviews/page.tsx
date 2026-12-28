"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Star } from "lucide-react";
import { CATEGORIES, PROS } from "@/data/catalog";
import { cn } from "@/lib/utils";

const EXTRA_REVIEWS = [
  {
    id: "er-1",
    categorySlug: "instahelp",
    author: "Nisha Kulkarni",
    locality: "Indiranagar, Bengaluru",
    date: "Yesterday",
    rating: 5,
    serviceName: "InstaHelp · Hourly House Help",
    comment: "Arrived in 14 minutes, cleared the entire kitchen sink, and mopped cleanly before our guests arrived.",
  },
  {
    id: "er-2",
    categorySlug: "laser-clinic",
    author: "Priya Nair",
    locality: "Bandra West, Mumbai",
    date: "4 days ago",
    rating: 5,
    serviceName: "Laser Hair Reduction · Face & Underarms",
    comment: "Very calm setup with sealed cooling tips. Zero redness and explained every post-care step clearly.",
  },
  {
    id: "er-3",
    categorySlug: "native",
    author: "Arjun Malhotra",
    locality: "Gurugram Phase 4, Delhi NCR",
    date: "1 week ago",
    rating: 5,
    serviceName: "Native M2 Smart RO",
    comment: "Technician checked inlet TDS on arrival, routed the pipe neatly behind the tile, and paired the app in 5 minutes.",
  },
];

export default function ReviewsPage() {
  const [filter, setFilter] = useState("all");

  const allReviews = useMemo(() => {
    const proReviews = PROS.flatMap((pro) =>
      pro.reviews.map((rev) => ({
        ...rev,
        categorySlug: pro.categorySlug,
        proName: pro.name,
        proId: pro.id,
      }))
    );
    return [
      ...EXTRA_REVIEWS.map((r) => ({ ...r, proName: "Verified specialist", proId: "" })),
      ...proReviews,
    ];
  }, []);

  const visible = useMemo(
    () =>
      filter === "all"
        ? allReviews
        : allReviews.filter((r) => r.categorySlug === filter),
    [allReviews, filter]
  );

  return (
    <div className="min-h-screen bg-[#faf8f4] pb-20">
      <div className="border-b border-[#e6e2da] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                Verified Customer Reviews
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl text-zinc-950">
                Trusted in millions of homes.
              </h1>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-[#e6e2da] bg-[#faf8f4] px-5 py-3">
              <div className="flex items-center gap-1 text-2xl font-semibold tabular-nums text-zinc-950">
                4.94 <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
              </div>
              <div className="text-xs text-zinc-600 leading-tight">
                Average across<br />verified visits
              </div>
            </div>
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold",
                filter === "all"
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-[#e6e2da] bg-white text-zinc-700"
              )}
            >
              All ({allReviews.length})
            </button>
            {CATEGORIES.filter((c) =>
              allReviews.some((r) => r.categorySlug === c.slug)
            ).map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setFilter(cat.slug)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold",
                  filter === cat.slug
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-[#e6e2da] bg-white text-zinc-700"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 grid gap-5 md:grid-cols-2">
        {visible.map((rev) => (
          <article
            key={rev.id}
            className="rounded-2xl border border-[#e6e2da] bg-white p-6 space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-zinc-950">
                  {rev.author}
                  <BadgeCheck className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="text-xs text-zinc-500">
                  {rev.locality} · {rev.date}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#faf8f4] border border-[#eee8df] px-2.5 py-1 text-xs font-semibold tabular-nums">
                {rev.rating}.0 <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
              </span>
            </div>

            <p className="text-sm leading-relaxed text-zinc-700">
              &ldquo;{rev.comment}&rdquo;
            </p>

            <div className="flex items-center justify-between border-t border-[#eee8df] pt-3 text-xs text-zinc-500">
              <span className="font-medium text-zinc-800">{rev.serviceName}</span>
              {rev.proId ? (
                <Link
                  href={`/pros/${rev.proId}`}
                  className="font-semibold text-blue-600 hover:underline"
                >
                  {rev.proName}
                </Link>
              ) : (
                <span>{rev.proName}</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
