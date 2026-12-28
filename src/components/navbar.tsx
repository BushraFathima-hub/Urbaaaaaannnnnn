"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  ChevronDown,
  MapPin,
  LocateFixed,
  Loader2,
  Menu,
  X,
} from "lucide-react";
import { CATEGORIES, CITIES, SERVICES, getCategoryImage, rankServicesByQuery } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { cn, formatINR } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    cityIndex,
    setCityIndex,
    currentCity,
    customLocation,
    setCustomLocation,
    isLocating,
    locationNote,
    detectCurrentLocation,
    cartCount,
    orders,
    setCommandOpen,
    setCartDrawerOpen,
    quickAddService,
    showToast,
  } = useBooking();

  const [cityMenuOpen, setCityMenuOpen] = useState(false);
  const [customAreaInput, setCustomAreaInput] = useState("");
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Header live search bar state
  const [headerQuery, setHeaderQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    setCityMenuOpen(false);
    setServicesOpen(false);
    setMobileMenuOpen(false);
    setSearchFocused(false);
  }, [pathname]);

  useEffect(() => {
    const closeMenus = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setCityMenuOpen(false);
      setServicesOpen(false);
      setMobileMenuOpen(false);
      setSearchFocused(false);
    };
    window.addEventListener("keydown", closeMenus);
    return () => window.removeEventListener("keydown", closeMenus);
  }, []);

  const headerMatches = useMemo(() => {
    const q = headerQuery.trim();
    if (!q) return SERVICES.filter((s) => s.bestseller || s.isNew).slice(0, 5);
    return rankServicesByQuery(SERVICES, q).slice(0, 6);
  }, [headerQuery]);

  const fullLocationLabel =
    customLocation ?? `${currentCity.locality}, ${currentCity.city}`;
  const locationShortLabel = customLocation
    ? customLocation.split(",")[0]?.trim() || customLocation
    : currentCity.locality;
  const locationSecondLine = customLocation ? "Service location" : currentCity.city;

  const handleSaveCustomArea = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customAreaInput.trim();
    if (!cleaned) return;
    setCustomLocation(cleaned);
    setCustomAreaInput("");
    setCityMenuOpen(false);
    showToast(`Location set to ${cleaned}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    if (headerMatches.length > 0 && headerQuery.trim()) {
      router.push(`/services/${headerMatches[0].slug}`);
    } else {
      router.push("/services");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#faf8f4]/82 backdrop-blur-xl border-b border-[#e6e2da]/90 safe-top-header transition-colors">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-5">
          {/* LEFT: Brand + Location Selector */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <span className="w-8 h-8 rounded-xl bg-zinc-900 text-white flex items-center justify-center font-semibold text-xs tracking-tight group-hover:bg-blue-600 group-hover:scale-105 transition-all">
                UC
              </span>
              <span className="font-serif text-lg tracking-tight text-zinc-950 hidden sm:inline">
                Urban Company
              </span>
            </Link>

            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => {
                  setCityMenuOpen((v) => !v);
                  setServicesOpen(false);
                }}
                title={fullLocationLabel}
                aria-label={`Change location: ${fullLocationLabel}`}
                aria-expanded={cityMenuOpen}
                className="dock-spring group relative flex w-[150px] flex-row items-center justify-between gap-2 rounded-xl border-0 bg-transparent px-2.5 py-2 text-zinc-700 hover:bg-zinc-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 lg:w-[184px]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-zinc-700" strokeWidth={1.8} />
                <span className="flex min-w-0 flex-1 flex-col text-left leading-tight">
                  <span className="truncate text-xs font-semibold text-zinc-950">{locationShortLabel}</span>
                  <span className="truncate text-[10px] font-medium text-zinc-500">{locationSecondLine}</span>
                </span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition group-hover:text-zinc-700" strokeWidth={1.5} />
              </button>

              {cityMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setCityMenuOpen(false)}
                  />
                  <div className="absolute left-0 mt-2 w-80 rounded-xl border border-[#e6e2da] bg-white shadow-sm z-50 p-3 space-y-3">
                    <button
                      type="button"
                      onClick={detectCurrentLocation}
                      disabled={isLocating}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 hover:bg-blue-600 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                    >
                      {isLocating ? (
                        <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                      ) : (
                        <LocateFixed className="w-4 h-4" strokeWidth={1.5} />
                      )}
                      <span>
                        {isLocating ? "Detecting..." : "Use My Current Location"}
                      </span>
                    </button>

                    {locationNote && (
                      <div className="text-xs text-zinc-700 bg-[#faf8f4] border border-[#e6e2da] rounded-lg px-3 py-2">
                        {locationNote}
                      </div>
                    )}

                    <form onSubmit={handleSaveCustomArea} className="flex gap-1.5">
                      <input
                        type="text"
                        value={customAreaInput}
                        onChange={(e) => setCustomAreaInput(e.target.value)}
                        placeholder="Enter area or pincode..."
                        className="flex-1 px-3 py-2 rounded-lg border border-[#e6e2da] text-sm text-zinc-950 placeholder:text-zinc-400 outline-none focus:border-zinc-900"
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-2 rounded-lg bg-zinc-900 text-white text-xs font-semibold"
                      >
                        Set
                      </button>
                    </form>

                    <div className="pt-2 border-t border-[#e6e2da] space-y-1">
                      {CITIES.map((c, idx) => {
                        const selected = !customLocation && idx === cityIndex;
                        return (
                          <button
                            key={c.city}
                            type="button"
                            onClick={() => {
                              setCityIndex(idx);
                              setCustomLocation(null);
                              setCityMenuOpen(false);
                              showToast(`Location set to ${c.locality}, ${c.city}`);
                            }}
                            className={cn(
                              "w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between transition-colors",
                              selected
                                ? "bg-zinc-900 text-white font-medium"
                                : "hover:bg-[#faf8f4] text-zinc-800"
                            )}
                          >
                            <span>
                              {c.locality}, {c.city}
                            </span>
                            <span
                              className={cn(
                                "text-xs",
                                selected ? "text-zinc-300" : "text-zinc-500"
                              )}
                            >
                              {c.avgEta}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* CENTER: Live Search Bar on lg+ Desktop */}
          <form onSubmit={handleSearchSubmit} className="relative hidden lg:block flex-1 max-w-sm xl:max-w-md">
            <div className="flex items-center gap-2 rounded-xl border border-[#e6e2da] bg-white/85 hover:bg-white hover:border-zinc-400 focus-within:bg-white focus-within:border-zinc-900 px-3.5 py-1.5 transition-all">
              <Search className="w-4 h-4 text-zinc-500 shrink-0" strokeWidth={1.5} />
              <input
                type="text"
                value={headerQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => {
                  setHeaderQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search AC, cleaning, salon, smart home..."
                className="flex-1 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none bg-transparent py-0.5"
              />
              {headerQuery && (
                <button
                  type="button"
                  onClick={() => setHeaderQuery("")}
                  className="text-xs text-zinc-500 hover:text-zinc-900 font-medium"
                >
                  Clear
                </button>
              )}
            </div>

            {searchFocused && (
              <div className="absolute left-0 right-0 mt-2 bg-white border border-[#e6e2da] rounded-xl shadow-sm z-50 overflow-hidden divide-y divide-[#e6e2da]">
                <div className="px-4 py-2 bg-[#faf8f4] text-xs font-medium text-zinc-600 flex justify-between">
                  <span>{headerQuery ? "Matching Services" : "Popular Services"}</span>
                  <span>Click to open or add</span>
                </div>
                {headerMatches.length === 0 ? (
                  <div className="px-4 py-4 text-sm text-zinc-600">
                    No exact match —{" "}
                    <Link href="/services" className="text-blue-600 font-semibold underline">
                      view all services
                    </Link>
                  </div>
                ) : (
                  headerMatches.map((srv) => (
                    <div
                      key={srv.id}
                      className="px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-[#faf8f4]"
                    >
                      <Link href={`/services/${srv.slug}`} className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-zinc-950 truncate flex items-center gap-2">
                          <span className="truncate">{srv.title}</span>
                          {srv.isNew && (
                            <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-semibold leading-none shrink-0">
                              NEW
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-zinc-500 truncate">{srv.categoryName}</div>
                      </Link>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-sm font-semibold tabular-nums">
                          {formatINR(srv.price)}
                        </span>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            quickAddService(srv);
                          }}
                          className="px-3 py-1 rounded-lg bg-zinc-900 hover:bg-blue-600 text-white text-xs font-semibold transition-colors"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </form>

          {/* RIGHT: Unified Pill Rail Navigation */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:flex items-center gap-0.5 rounded-xl border border-[#e6e2da] bg-white/80 p-1">
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="service-category-menu"
                  onClick={() => {
                    setServicesOpen((v) => !v);
                    setCityMenuOpen(false);
                  }}
                  className={cn(
                    "dock-spring px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1",
                    pathname.startsWith("/services")
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-700 hover:bg-[#faf8f4] hover:text-zinc-950"
                  )}
                >
                  <span>Services</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-75" strokeWidth={1.5} />
                </button>

                {servicesOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setServicesOpen(false)}
                    />
                    <div id="service-category-menu" className="absolute right-0 mt-2.5 w-[min(580px,calc(100vw_-_2rem))] max-h-[min(70dvh,36rem)] overflow-y-auto overscroll-contain rounded-2xl border border-[#e6e2da] bg-white shadow-lg z-50 p-4 space-y-3 animate-reel-in">
                      <div className="flex items-center justify-between pb-2 border-b border-[#e6e2da]">
                        <span className="text-sm font-semibold text-zinc-950">
                          Service Categories
                        </span>
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="text-xs font-semibold text-blue-600 hover:underline"
                        >
                          See all services →
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {CATEGORIES.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/services?category=${cat.slug}`}
                            onClick={() => setServicesOpen(false)}
                            className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#faf8f4] transition-colors group"
                          >
                            <Image
                              src={getCategoryImage(cat.slug)}
                              alt={cat.name}
                              width={40}
                              height={40}
                              sizes="40px"
                              className="w-10 h-10 rounded-lg object-cover shrink-0 border border-[#e6e2da] group-hover:scale-105 transition-transform"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-medium text-zinc-950 group-hover:text-blue-600 flex items-start justify-between gap-1.5">
                                <span className="leading-snug">{cat.name}</span>
                                {cat.hasNew && (
                                  <span className="mt-0.5 px-1.5 py-0.5 rounded bg-blue-600 text-white text-[9px] font-semibold leading-none shrink-0">
                                    NEW
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-zinc-500">
                                From {formatINR(cat.startingPrice)}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <Link
                href="/native"
                className={cn(
                  "dock-spring hidden lg:inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold",
                  pathname === "/native"
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-700 hover:bg-[#faf8f4] hover:text-zinc-950"
                )}
              >
                Native
              </Link>

              <Link
                href="/instahelp"
                className={cn(
                  "dock-spring hidden lg:inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold",
                  pathname === "/instahelp"
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-700 hover:bg-[#faf8f4] hover:text-zinc-950"
                )}
              >
                InstaHelp
              </Link>

              <Link
                href="/bookings"
                className={cn(
                  "dock-spring inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold",
                  pathname === "/bookings"
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-700 hover:bg-[#faf8f4] hover:text-zinc-950"
                )}
              >
                <span>Bookings</span>
                {orders.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-semibold leading-none">
                    {orders.length}
                  </span>
                )}
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="lg:hidden flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-[#e6e2da] bg-white/80 text-zinc-700"
              aria-label="Search services"
            >
              <Search className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Open booking cart"
              className="dock-spring inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-600 hover:-translate-y-0.5 sm:text-sm lg:gap-2 lg:px-3.5"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span className="hidden lg:inline">Cart</span>
              {cartCount > 0 && (
                <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-xs font-semibold leading-none tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-[#e6e2da] text-zinc-800"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="md:hidden max-h-[75dvh] space-y-3 overflow-y-auto overscroll-contain border-t border-[#e6e2da] bg-white px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
            <button
              type="button"
              onClick={() => {
                detectCurrentLocation();
                setMobileMenuOpen(false);
              }}
              className="w-full min-h-11 px-3.5 py-2.5 rounded-lg border border-[#e6e2da] bg-[#faf8f4] text-zinc-900 text-sm font-semibold flex items-center justify-center gap-2"
            >
              <LocateFixed className="w-4 h-4 text-blue-600" strokeWidth={1.5} />
              Use My Current Location ({fullLocationLabel})
            </button>
            <div className="grid grid-cols-2 gap-2">
              {CITIES.map((city, idx) => (
                <button
                  key={city.city}
                  type="button"
                  onClick={() => {
                    setCityIndex(idx);
                    setCustomLocation(null);
                    setMobileMenuOpen(false);
                    showToast(`Location set to ${city.locality}, ${city.city}`);
                  }}
                  className={cn(
                    "min-h-11 px-3 py-2 rounded-lg border text-left text-xs font-medium transition-colors",
                    !customLocation && cityIndex === idx
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-[#e6e2da] bg-white text-zinc-700 hover:bg-[#faf8f4]"
                  )}
                >
                  {city.locality}, {city.city}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                handleSaveCustomArea(e);
                setMobileMenuOpen(false);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={customAreaInput}
                onChange={(e) => setCustomAreaInput(e.target.value)}
                placeholder="Enter area or pincode"
                aria-label="Enter area or pincode"
                className="min-w-0 flex-1 px-3 py-2 rounded-lg border border-[#e6e2da] text-sm outline-none focus:border-zinc-900"
              />
              <button
                type="submit"
                className="min-h-11 px-4 py-2 rounded-lg bg-zinc-900 text-white text-sm font-semibold"
              >
                Set
              </button>
            </form>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/services"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-11 px-3 py-2.5 rounded-lg border border-[#e6e2da] bg-[#faf8f4] text-sm font-semibold text-zinc-950 flex items-center justify-center text-center"
              >
                All Services
              </Link>
              <Link
                href="/categories"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-11 px-3 py-2.5 rounded-lg border border-[#e6e2da] bg-[#faf8f4] text-sm font-semibold text-zinc-950 flex items-center justify-center text-center"
              >
                Categories
              </Link>
              <Link
                href="/native"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-11 px-3 py-2.5 rounded-lg border border-[#e6e2da] bg-[#faf8f4] text-sm font-semibold text-zinc-950 flex items-center justify-center text-center"
              >
                Native
              </Link>
              <Link
                href="/instahelp"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-11 px-3 py-2.5 rounded-lg border border-[#e6e2da] bg-[#faf8f4] text-sm font-semibold text-zinc-950 flex items-center justify-center text-center"
              >
                InstaHelp
              </Link>
              <Link
                href="/bookings"
                onClick={() => setMobileMenuOpen(false)}
                className="col-span-2 min-h-11 px-3 py-2.5 rounded-lg bg-zinc-950 text-sm font-semibold text-white flex items-center justify-center text-center"
              >
                My Bookings
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
