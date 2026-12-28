"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Minus, Plus, Search, Star } from "lucide-react";
import {
  CATEGORIES,
  SERVICES,
  getServiceImage,
  rankServicesByQuery,
} from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { cn, formatINR } from "@/lib/utils";

function ServicesDirectoryInner() {
  const searchParams = useSearchParams();
  const {
    currentCity,
    quickAddService,
    getServiceQuantity,
    adjustServiceQuantity,
  } = useBooking();

  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") ?? "all"
  );
  const [onlyNew, setOnlyNew] = useState(searchParams.get("filter") === "new");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"recommended" | "price-asc" | "rating">(
    "recommended"
  );

  useEffect(() => {
    setActiveCategory(searchParams.get("category") ?? "all");
    setOnlyNew(searchParams.get("filter") === "new");
  }, [searchParams]);

  const selectCategory = (slug: string) => {
    setActiveCategory(slug);
    setOnlyNew(false);
    const url =
      slug === "all"
        ? "/services"
        : `/services?category=${encodeURIComponent(slug)}`;
    window.history.replaceState(null, "", url);
  };

  const activeMeta = useMemo(
    () => CATEGORIES.find((c) => c.slug === activeCategory),
    [activeCategory]
  );

  const filtered = useMemo(() => {
    const base = SERVICES.filter((s) => {
      if (activeCategory !== "all" && s.categorySlug !== activeCategory) {
        return false;
      }
      if (onlyNew && !s.isNew) return false;
      return true;
    });
    const searched = query.trim() ? rankServicesByQuery(base, query) : base;
    if (sortBy === "price-asc") {
      return [...searched].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "rating") {
      return [...searched].sort((a, b) => b.rating - a.rating);
    }
    return searched;
  }, [activeCategory, onlyNew, query, sortBy]);

  return (
    <div className="min-h-screen bg-[#faf8f4] pb-20">
      {/* Simple Editorial Header */}
      <div className="border-b border-[#e6e2da] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <Link href="/" className="hover:text-zinc-950">
              Home
            </Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-zinc-950">
              Categories
            </Link>
            <span>/</span>
            <span className="font-medium text-zinc-950">
              {onlyNew
                ? "New Launches"
                : activeMeta
                  ? activeMeta.name
                  : "All Services"}
            </span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h1 className="font-serif text-3xl sm:text-4xl text-zinc-950 tracking-tight">
                {onlyNew
                  ? "New & Noteworthy"
                  : activeMeta
                    ? activeMeta.name
                    : "All Home Services"}
              </h1>
              <p className="text-sm text-zinc-600 max-w-2xl">
                {activeMeta
                  ? activeMeta.shortDesc
                  : `${filtered.length} fixed-rate services available in ${currentCity.locality}, ${currentCity.city}.`}
              </p>
            </div>
            <Link
              href="/categories"
              className="text-xs font-semibold text-zinc-700 hover:text-zinc-950 inline-flex items-center gap-1"
            >
              Browse by category <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#e6e2da] bg-[#faf8f4] px-3.5 py-2.5 focus-within:bg-white focus-within:border-zinc-900">
              <Search className="h-4 w-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search AC, facial, RO, kitchen clean, plumber..."
                className="min-w-0 flex-1 bg-transparent text-sm text-zinc-950 placeholder:text-zinc-400 outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs font-medium text-zinc-500 hover:text-zinc-900"
                >
                  Clear
                </button>
              )}
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort services"
              className="rounded-xl border border-[#e6e2da] bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-800 outline-none focus:border-zinc-900"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {/* Clean Horizontal Category Chips */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => selectCategory("all")}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                activeCategory === "all" && !onlyNew
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-[#e6e2da] bg-white text-zinc-700 hover:border-zinc-400"
              )}
            >
              All ({SERVICES.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setOnlyNew(!onlyNew);
              }}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                onlyNew
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100"
              )}
            >
              New
            </button>
            {CATEGORIES.map((cat) => {
              const count = SERVICES.filter(
                (s) => s.categorySlug === cat.slug
              ).length;
              const active = activeCategory === cat.slug && !onlyNew;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => selectCategory(cat.slug)}
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap",
                    active
                      ? "border-zinc-950 bg-zinc-950 text-white"
                      : "border-[#e6e2da] bg-white text-zinc-700 hover:border-zinc-400"
                  )}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Simple Clean 3-Column Card Grid */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#e6e2da] bg-white p-12 text-center space-y-3">
            <p className="font-serif text-2xl text-zinc-950">No services found</p>
            <p className="text-sm text-zinc-600">
              Try a different keyword or reset the category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                selectCategory("all");
              }}
              className="rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-600"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((srv) => {
              const qty = getServiceQuantity(srv.id);
              return (
                <article
                  key={srv.id}
                  className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#e6e2da] bg-white transition-colors hover:border-[#c9c3b8]"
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
                        sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
                        unoptimized
                        className="object-cover"
                      />
                    </Link>

                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-zinc-500 truncate">
                          {srv.categoryName}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-zinc-800 shrink-0 tabular-nums">
                          <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                          {srv.rating.toFixed(2)}
                        </span>
                      </div>

                      <Link
                        href={`/services/${srv.slug}`}
                        className="block font-serif text-xl leading-snug text-zinc-950 hover:text-blue-700 transition-colors"
                      >
                        {srv.title}
                      </Link>
                      <p className="text-xs leading-relaxed text-zinc-600 line-clamp-2">
                        {srv.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mx-4 flex items-center justify-between gap-3 border-t border-[#eee8df] py-3.5">
                    <div className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-base font-semibold text-zinc-950">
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
                        className="text-xs font-semibold text-zinc-600 hover:text-zinc-950"
                      >
                        Details
                      </Link>
                      {qty > 0 ? (
                        <div className="inline-flex items-center rounded-lg bg-zinc-950 text-white">
                          <button
                            type="button"
                            onClick={() => adjustServiceQuantity(srv, -1)}
                            aria-label={`Remove one ${srv.title}`}
                            className="p-2 hover:bg-zinc-800 rounded-l-lg"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 text-xs font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustServiceQuantity(srv, 1)}
                            aria-label={`Add one ${srv.title}`}
                            className="p-2 hover:bg-zinc-800 rounded-r-lg"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => quickAddService(srv)}
                          className="rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-600 transition-colors"
                        >
                          + Add
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#faf8f4] p-8 text-sm text-zinc-500">
          Loading services...
        </div>
      }
    >
      <ServicesDirectoryInner />
    </Suspense>
  );
}
