"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Plus, Minus, ArrowRight, Sparkles } from "lucide-react";
import {
  CATEGORIES,
  SERVICES,
  ServiceItem,
  getCategoryImage,
  getServiceCampaign,
  getServiceImage,
  rankServicesByQuery,
} from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { cn, formatINR } from "@/lib/utils";

function ServicesBrowserInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const {
    setBookingModalService,
    currentCity,
    cartCount,
    quickAddService,
    getServiceQuantity,
    adjustServiceQuantity,
  } = useBooking();

  const initialCat = searchParams.get("category") ?? "all";
  const initialFilter = searchParams.get("filter") === "new" ? "new" : "none";

  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [query, setQuery] = useState("");
  const [quickFilter, setQuickFilter] = useState<
    "none" | "new" | "under500" | "bestseller" | "express" | "under60m"
  >(initialFilter);
  const [sortBy, setSortBy] = useState<"recommended" | "price-asc" | "rating">("recommended");
  const [viewMode, setViewMode] = useState<"sections" | "grid">("sections");

  React.useEffect(() => {
    setActiveCategory(searchParams.get("category") ?? "all");
    setQuickFilter(searchParams.get("filter") === "new" ? "new" : "none");
  }, [searchParams]);

  const handleCategoryChange = (slug: string) => {
    setActiveCategory(slug);
    setQuickFilter("none");
    const url = slug === "all" ? "/services" : `/services?category=${encodeURIComponent(slug)}`;
    window.history.replaceState(null, "", url);
  };

  const handleNewLaunches = () => {
    setActiveCategory("all");
    setQuickFilter("new");
    window.history.replaceState(null, "", "/services?filter=new");
  };

  const newServicesCount = useMemo(() => SERVICES.filter((s) => s.isNew).length, []);

  const filtered = useMemo(() => {
    const baseList = SERVICES.filter((s) => {
      const catOk = activeCategory === "all" || s.categorySlug === activeCategory;
      const chipOk =
        quickFilter === "none"
          ? true
          : quickFilter === "new"
            ? Boolean(s.isNew)
            : quickFilter === "under500"
              ? s.price <= 500
              : quickFilter === "bestseller"
                ? Boolean(s.bestseller)
                : quickFilter === "under60m"
                  ? s.durationMins <= 60
                  : s.etaLabel.includes("min");
      return catOk && chipOk;
    });

    const list = query.trim() ? rankServicesByQuery(baseList, query) : baseList;

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "rating") return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeCategory, query, quickFilter, sortBy]);

  const sectionsToRender = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      category: cat,
      items: filtered.filter((s) => s.categorySlug === cat.slug),
    })).filter((g) => g.items.length > 0);
  }, [filtered]);

  const activeCategoryObj = useMemo(
    () => CATEGORIES.find((c) => c.slug === activeCategory),
    [activeCategory]
  );

  const showSectionWise =
    viewMode === "sections" && activeCategory === "all" && !query.trim() && sortBy === "recommended";

  const renderServiceCard = (srv: ServiceItem) => {
    const qty = getServiceQuantity(srv.id);
    const campaign = getServiceCampaign(srv);

    return (
      <div
        key={srv.id}
        className={cn(
          "studio-card group flex h-full min-w-0 flex-col justify-between overflow-hidden border-[#e6e2da] bg-white"
        )}
      >
        <div>
          <Link
            href={`/services/${srv.slug}`}
            prefetch={false}
            onPointerEnter={() => router.prefetch(`/services/${srv.slug}`)}
            onFocus={() => router.prefetch(`/services/${srv.slug}`)}
            className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#eee8df] bg-[#f5f2ed]"
          >
            <Image
              src={getServiceImage(srv)}
              alt={srv.title}
              fill
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 100vw"
              unoptimized
              className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
            />
          </Link>

          <div className="p-4 pb-3 sm:p-5 sm:pb-4">
            <div className="flex items-center justify-between gap-2">
              <span
                className={cn(
                  "text-[11px] font-semibold uppercase tracking-[0.08em]",
                  campaign.accentText
                )}
              >
                {campaign.headline}
              </span>
              {srv.isNew && (
                <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                  New
                </span>
              )}
            </div>

            <Link
              href={`/services/${srv.slug}`}
              prefetch={false}
              onPointerEnter={() => router.prefetch(`/services/${srv.slug}`)}
              onFocus={() => router.prefetch(`/services/${srv.slug}`)}
              className="mt-2 block font-serif text-xl leading-snug text-zinc-950 transition-opacity hover:opacity-80 sm:text-[1.3rem]"
            >
              {srv.title}
            </Link>

            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed line-clamp-2 mt-2">
              {srv.subtitle}
            </p>
          </div>
        </div>

        <div
          className={cn(
            "mx-4 flex min-h-[60px] items-center justify-between gap-2 border-t border-[#eee8df] py-3 sm:mx-5 sm:gap-3"
          )}
        >
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-semibold tabular-nums text-zinc-950">
              {formatINR(srv.price)}
            </span>
            {srv.originalPrice && (
              <span className="text-xs line-through tabular-nums text-zinc-400">
                {formatINR(srv.originalPrice)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setBookingModalService(srv)}
              className={cn(
                "min-h-11 px-1 text-xs font-semibold inline-flex items-center gap-1 transition-colors",
                campaign.ctaText
              )}
            >
              <span>Book</span>
              <ArrowRight
                className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                strokeWidth={1.75}
              />
            </button>
            {qty > 0 ? (
              <div className="inline-flex items-center rounded-lg bg-zinc-900 text-white">
                <button
                  type="button"
                  onClick={() => adjustServiceQuantity(srv, -1)}
                  aria-label={`Remove one ${srv.title}`}
                  className="min-h-11 min-w-10 px-2.5 py-1.5 hover:bg-zinc-800 rounded-l-lg"
                >
                  <Minus className="w-3 h-3" strokeWidth={1.5} />
                </button>
                <span className="px-2 text-xs tabular-nums font-semibold">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => adjustServiceQuantity(srv, 1)}
                  aria-label={`Add one ${srv.title}`}
                  className="min-h-11 min-w-10 px-2.5 py-1.5 hover:bg-zinc-800 rounded-r-lg"
                >
                  <Plus className="w-3 h-3" strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => quickAddService(srv)}
                className="dock-spring min-h-11 px-4 py-1.5 rounded-lg bg-zinc-900 hover:bg-blue-600 text-white text-xs font-semibold"
              >
                + Add
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={cn("min-h-screen bg-white", cartCount > 0 ? "pb-36 md:pb-24" : "pb-12")}>
      {/* Top Directory Header */}
      <section className="border-b border-[#e6e2da] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <Link href="/" className="hover:text-zinc-950">
              Home
            </Link>
            <span>/</span>
            <span className="text-zinc-950 font-medium">
              {quickFilter === "new"
                ? "New Launches"
                : activeCategoryObj
                  ? activeCategoryObj.name
                  : "All Services"}
            </span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950">
                {quickFilter === "new"
                  ? "New Services (9)"
                  : activeCategoryObj
                    ? activeCategoryObj.name
                    : "All Home Services"}
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 mt-1">
                {activeCategoryObj
                  ? activeCategoryObj.shortDesc
                  : `Showing ${filtered.length} verified services in ${currentCity.city} with upfront prices.`}
              </p>
            </div>

            {activeCategory === "all" && !query.trim() && (
              <div className="inline-flex rounded-xl bg-[#f5f5f7] p-1 text-xs border border-black/[0.04]">
                <button
                  type="button"
                  onClick={() => setViewMode("sections")}
                  className={cn(
                    "min-h-10 px-3 py-1 rounded-lg font-medium transition-all",
                    viewMode === "sections"
                      ? "bg-white text-zinc-950 shadow-xs"
                      : "text-zinc-600"
                  )}
                >
                  Section-Wise
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "min-h-10 px-3 py-1 rounded-lg font-medium transition-all",
                    viewMode === "grid"
                      ? "bg-white text-zinc-950 shadow-xs"
                      : "text-zinc-600"
                  )}
                >
                  All Grid
                </button>
              </div>
            )}
          </div>

          {/* Search, Sort & Quick Filter Pills */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="min-h-11 flex-1 flex items-center gap-2.5 bg-[#faf8f4] border border-[#e6e2da] rounded-lg px-4 py-2 focus-within:bg-white focus-within:border-zinc-900 transition-colors">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" strokeWidth={1.5} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by service name, issue, or room..."
                className="flex-1 text-xs sm:text-sm outline-none bg-transparent text-zinc-950 placeholder:text-zinc-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs text-zinc-500 hover:text-zinc-900"
                >
                  Clear
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="min-h-11 px-4 py-2 rounded-lg border border-[#e6e2da] bg-white text-xs font-semibold text-zinc-800 outline-none"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Sort: Lowest Price</option>
              <option value="rating">Sort: Highest Rated</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm">
            {[
              { id: "new", label: `New Services (${newServicesCount})`, badge: true },
              { id: "under500", label: "Under ₹500" },
              { id: "under60m", label: "Under 60 min" },
              { id: "bestseller", label: "Most Popular" },
              { id: "express", label: "Quick Arrival" },
            ].map((chip) => {
              const active = quickFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() =>
                    setQuickFilter(active ? "none" : (chip.id as typeof quickFilter))
                  }
                  className={cn(
                    "min-h-11 px-3 py-1.5 rounded-lg border font-semibold transition-colors inline-flex items-center gap-1.5",
                    active
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-[#e6e2da] bg-white text-zinc-700 hover:border-zinc-400"
                  )}
                >
                  {chip.badge && (
                    <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] leading-none">
                      NEW
                    </span>
                  )}
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compact touch navigation replaces the desktop section rail on phones and tablets. */}
      <nav
        aria-label="Browse service categories"
        className="sticky top-[calc(4rem+env(safe-area-inset-top,0px))] z-30 border-b border-[#e6e2da] bg-white/95 backdrop-blur-md xl:hidden"
      >
        <div className="no-scrollbar mx-auto flex max-w-7xl snap-x snap-mandatory gap-2 overflow-x-auto px-4 py-2.5 sm:px-6">
          <button
            type="button"
            aria-pressed={activeCategory === "all" && quickFilter !== "new"}
            onClick={() => handleCategoryChange("all")}
            className={cn(
              "min-h-11 shrink-0 snap-start rounded-full border px-4 text-xs font-semibold transition-colors",
              activeCategory === "all" && quickFilter !== "new"
                ? "border-zinc-950 bg-zinc-950 text-white"
                : "border-[#e6e2da] bg-white text-zinc-700"
            )}
          >
            All services
          </button>
          <button
            type="button"
            aria-pressed={quickFilter === "new"}
            onClick={handleNewLaunches}
            className={cn(
              "min-h-11 shrink-0 snap-start rounded-full border px-4 text-xs font-semibold transition-colors",
              quickFilter === "new"
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-blue-100 bg-blue-50 text-blue-700"
            )}
          >
            New launches
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              aria-pressed={activeCategory === cat.slug}
              onClick={() => handleCategoryChange(cat.slug)}
              className={cn(
                "min-h-11 shrink-0 snap-start rounded-full border px-4 text-xs font-semibold transition-colors",
                activeCategory === cat.slug
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-[#e6e2da] bg-white text-zinc-700"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </nav>

      {/* Main 2-Column Layout: Sticky Section Rail + Cards */}
      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Sticky Desktop Left Section Rail */}
        <aside className="hidden xl:block xl:col-span-3 sticky top-28 space-y-2">
          <div className="ios-card bg-white p-2.5 space-y-1">
            <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
              Jump to Section
            </div>

            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors",
                activeCategory === "all" && quickFilter !== "new"
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-700 hover:bg-[#f5f5f7]"
              )}
            >
              <span>All Sections</span>
              <span className="font-mono text-[11px] opacity-70">{SERVICES.length}</span>
            </button>

            <button
              type="button"
              onClick={handleNewLaunches}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors",
                quickFilter === "new"
                  ? "bg-blue-600 text-white"
                  : "text-blue-700 bg-blue-50/70 hover:bg-blue-100/70"
              )}
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> New Launches
              </span>
              <span className="font-mono text-[11px]">{newServicesCount}</span>
            </button>

            <div className="pt-1 border-t border-zinc-100 space-y-0.5">
              {CATEGORIES.map((cat) => {
                const count = SERVICES.filter((s) => s.categorySlug === cat.slug).length;
                const active = activeCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => handleCategoryChange(cat.slug)}
                    className={cn(
                      "w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs text-left transition-colors",
                      active
                        ? "bg-zinc-950 text-white font-semibold"
                        : "text-zinc-700 hover:bg-[#f5f5f7]"
                    )}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Image
                        src={getCategoryImage(cat.slug)}
                        alt=""
                        width={24}
                        height={24}
                        unoptimized
                        loading="eager"
                        className="w-6 h-6 rounded-md object-cover shrink-0 bg-[#f5f2ed]"
                      />
                      <span className="leading-snug line-clamp-2">{cat.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {cat.hasNew && (
                        <span
                          className={cn(
                            "w-1.5 h-1.5 rounded-full",
                            active ? "bg-blue-400" : "bg-blue-600"
                          )}
                        />
                      )}
                      <span className="font-mono text-[11px] opacity-65">{count}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Service Grid / Sections */}
        <div className="min-w-0 lg:col-span-12 xl:col-span-9">
          {filtered.length === 0 ? (
            <div className="ios-card bg-white p-12 text-center space-y-3">
              <p className="text-sm text-zinc-600">No services match your current filters.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setQuickFilter("none");
                  handleCategoryChange("all");
                }}
                className="px-5 py-2 rounded-full bg-zinc-950 text-white text-xs font-medium"
              >
                Reset All Filters
              </button>
            </div>
          ) : showSectionWise ? (
            <div className="space-y-8">
              {sectionsToRender.map(({ category, items }) => (
                <div key={category.slug} className="space-y-4">
                  <div className="flex flex-wrap items-end justify-between gap-3 pb-3 border-b border-black/[0.08]">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 flex items-center gap-2.5">
                        <span>{category.name}</span>
                        {category.hasNew && (
                          <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-xs font-semibold">
                            NEW
                          </span>
                        )}
                      </h2>
                      <p className="text-sm text-zinc-600 mt-0.5">{category.shortDesc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCategoryChange(category.slug)}
                      className="text-sm font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
                    >
                      View section ({items.length}) <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map(renderServiceCard)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map(renderServiceCard)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 text-xs font-mono text-zinc-500">
          Loading catalog...
        </div>
      }
    >
      <ServicesBrowserInner />
    </Suspense>
  );
}
