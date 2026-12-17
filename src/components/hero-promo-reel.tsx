"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SERVICES } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { cn } from "@/lib/utils";

interface ReelSlide {
  id: string;
  brand: string;
  subBrand: string;
  headline: string;
  oldPrice: string;
  newPrice: string;
  badge: string;
  ctaLabel: string;
  surfaceClass: string;
  badgeClass: string;
  ctaClass: string;
  serviceId: string;
  packPrice: number;
  packTitle: string;
  packVariant: string;
}

const REEL_SLIDES: ReelSlide[] = [
  {
    id: "instahelp",
    brand: "InstaHelp",
    subBrand: "by Urban Company",
    headline: "2-visit pack at just",
    oldPrice: "₹215",
    newPrice: "₹33/visit",
    badge: "85% OFF",
    ctaLabel: "Claim Pack",
    surfaceClass: "bg-[#6D28D9] text-white border-[#5B21B6]",
    badgeClass: "bg-white/20 text-white",
    ctaClass: "bg-white text-zinc-900 hover:bg-[#faf8f4]",
    serviceId: "srv-bathroom-clean",
    packPrice: 66,
    packTitle: "InstaHelp 2-Visit Express Pack",
    packVariant: "2-Visit Pack (85% OFF)",
  },
  {
    id: "cooling",
    brand: "Foam-Jet AC",
    subBrand: "Summer Care",
    headline: "Deep AC service from",
    oldPrice: "₹649",
    newPrice: "₹499",
    badge: "30-DAY COVER",
    ctaLabel: "Book AC Care",
    surfaceClass: "bg-[#1D4ED8] text-white border-[#1E40AF]",
    badgeClass: "bg-white/20 text-white",
    ctaClass: "bg-white text-zinc-900 hover:bg-[#faf8f4]",
    serviceId: "srv-ac-foam",
    packPrice: 499,
    packTitle: "Foam-Jet AC Service",
    packVariant: "1 AC Unit (Split/Window)",
  },
  {
    id: "smarthome",
    brand: "Smart Home",
    subBrand: "New Launch",
    headline: "Switches, CCTV & locks from",
    oldPrice: "₹899",
    newPrice: "₹599",
    badge: "NEW",
    ctaLabel: "Book Setup",
    surfaceClass: "bg-[#18181B] text-white border-zinc-800",
    badgeClass: "bg-blue-600 text-white",
    ctaClass: "bg-white text-zinc-900 hover:bg-blue-500 hover:text-white",
    serviceId: "srv-smart-home",
    packPrice: 599,
    packTitle: "CCTV & Smart Home Setup",
    packVariant: "1 Room / Camera Starter",
  },
  {
    id: "watercare",
    brand: "Pure Water",
    subBrand: "RO & Tank Care",
    headline: "RO filter & tank clean from",
    oldPrice: "₹499",
    newPrice: "₹399",
    badge: "90-DAY COVER",
    ctaLabel: "Schedule Check",
    surfaceClass: "bg-[#047857] text-white border-[#065F46]",
    badgeClass: "bg-white/20 text-white",
    ctaClass: "bg-white text-zinc-900 hover:bg-[#faf8f4]",
    serviceId: "srv-ro-service",
    packPrice: 399,
    packTitle: "RO water purifier service",
    packVariant: "Complete RO Service + Tank Sanitize",
  },
];

function ReelArtwork({ slideId }: { slideId: string }) {
  if (slideId === "instahelp") {
    return (
      <svg viewBox="0 0 180 120" fill="none" className="w-40 sm:w-44 h-28 shrink-0" aria-hidden="true">
        <circle cx="28" cy="28" r="3" fill="white" fillOpacity="0.65" className="animate-pulse-soft" />
        <circle cx="152" cy="24" r="4" fill="white" fillOpacity="0.55" className="animate-pulse-soft" />
        <path d="M142 42l2-5 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#FDE68A" className="animate-float-gentle" />
        <path d="M114 48h34l-5 44h-24l-5-44Z" fill="#A5F3FC" stroke="#18181B" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M112 48h38" stroke="#18181B" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M126 18v72" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
        <g className="animate-float-gentle">
          <path d="M52 54h52l-6 36H58l-6-36Z" fill="#86EFAC" stroke="#18181B" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="61" y="39" width="34" height="8" rx="4" fill="#DDD6FE" stroke="#18181B" strokeWidth="1.5" />
          <rect x="64" y="31" width="28" height="8" rx="4" fill="#FBCFE8" stroke="#18181B" strokeWidth="1.5" />
          <path d="M64 64h28M66 74h24" stroke="#18181B" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <path d="M20 74h30c-2 8-8 12-15 12s-13-4-15-12Z" fill="#E4E4E7" stroke="#18181B" strokeWidth="1.5" />
        <path d="M24 88h22" stroke="#18181B" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M76 92l66-14" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M140 72l14 4-4 14-16-4 6-14Z" fill="#FDE047" stroke="#18181B" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  if (slideId === "cooling") {
    return (
      <svg viewBox="0 0 180 120" fill="none" className="w-40 sm:w-44 h-28 shrink-0" aria-hidden="true">
        <rect x="26" y="18" width="128" height="34" rx="8" fill="white" stroke="#18181B" strokeWidth="1.5" />
        <path d="M40 42h100" stroke="#18181B" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="138" cy="30" r="3" fill="#10B981" className="animate-pulse-soft" />
        <g className="animate-wave-drift">
          <path d="M48 62c0 10-8 14-8 24" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M90 62c0 12-6 18-6 30" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M132 62c0 10-8 14-8 24" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <circle cx="66" cy="96" r="10" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.5" className="animate-float-gentle" />
        <path d="M66 90v12M60 96h12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (slideId === "smarthome") {
    return (
      <svg viewBox="0 0 180 120" fill="none" className="w-40 sm:w-44 h-28 shrink-0" aria-hidden="true">
        <circle cx="90" cy="56" r="44" stroke="#60A5FA" strokeOpacity="0.3" strokeWidth="1.5" className="animate-pulse-soft" />
        <circle cx="90" cy="56" r="30" stroke="#34D399" strokeOpacity="0.55" strokeWidth="1.5" className="animate-pulse-soft" />
        <path d="M48 56L90 24l42 32v40H48V56Z" fill="#27272A" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="77" y="54" width="26" height="34" rx="6" fill="#18181B" stroke="#60A5FA" strokeWidth="1.5" />
        <circle cx="90" cy="67" r="4" fill="#34D399" className="animate-float-gentle" />
        <path d="M84 78h12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 120" fill="none" className="w-40 sm:w-44 h-28 shrink-0" aria-hidden="true">
      <rect x="44" y="18" width="54" height="80" rx="8" fill="white" stroke="#064E3B" strokeWidth="1.5" />
      <rect x="54" y="28" width="34" height="16" rx="3" fill="#A7F3D0" stroke="#065F46" strokeWidth="1.5" />
      <path d="M98 54h18v12" stroke="white" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M116 72c4 6 6 9 6 12a6 6 0 1 1-12 0c0-3 2-6 6-12Z" fill="#A7F3D0" className="animate-float-gentle" />
      <rect x="134" y="64" width="22" height="32" rx="4" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.5" />
      <path d="M136 80h18" stroke="#A7F3D0" strokeWidth="1.5" className="animate-wave-drift" />
    </svg>
  );
}

export function HeroPromoReel() {
  const { addToCart, showToast } = useBooking();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % REEL_SLIDES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const active = REEL_SLIDES[index] ?? REEL_SLIDES[0];

  const handleClaim = () => {
    const srv = SERVICES.find((s) => s.id === active.serviceId) ?? SERVICES[0];
    addToCart({
      serviceId: srv.id,
      slug: srv.slug,
      title: active.packTitle,
      code: srv.code,
      variantId: `reel-${active.id}`,
      variantLabel: active.packVariant,
      addonIds: [],
      addonLabels: [],
      unitPrice: active.packPrice,
      durationMins: srv.durationMins,
      quantity: 1,
    });
    showToast(`Added ${active.packTitle} to cart`);
  };

  return (
    <div
      className={cn(
        "rounded-xl border p-5 sm:p-6 relative overflow-hidden transition-colors duration-200",
        active.surfaceClass
      )}
    >
      {/* Top Progress Bar */}
      <div className="grid grid-cols-4 gap-1.5 mb-4">
        {REEL_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`Slide ${slide.brand}`}
            className="h-1 rounded-sm overflow-hidden bg-white/25"
          >
            {idx < index && <div className="h-full w-full bg-white" />}
            {idx === index && (
              <div key={slide.id} className="h-full w-full bg-white animate-reel-progress" />
            )}
          </button>
        ))}
      </div>

      {/* Animated Scene Content */}
      <div
        key={active.id}
        className="animate-reel-in flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-2 z-10 min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="font-serif italic text-2xl tracking-tight">
              {active.brand}
            </span>
            <span className="text-xs opacity-85">{active.subBrand}</span>
          </div>

          <div className="text-base sm:text-lg font-semibold leading-snug">
            {active.headline}{" "}
            <span className="line-through opacity-75 font-normal mr-1">
              {active.oldPrice}
            </span>
            <span>{active.newPrice}</span>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <span
              className={cn(
                "px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide",
                active.badgeClass
              )}
            >
              {active.badge}
            </span>
            <button
              type="button"
              onClick={handleClaim}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors",
                active.ctaClass
              )}
            >
              {active.ctaLabel}
            </button>
          </div>
        </div>

        <div className="self-end sm:self-center">
          <ReelArtwork slideId={active.id} />
        </div>
      </div>

      {/* Clean Prev / Next Controls Only (No Auto-Playing Label) */}
      <div className="mt-3 flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={() =>
            setIndex((prev) => (prev - 1 + REEL_SLIDES.length) % REEL_SLIDES.length)
          }
          aria-label="Previous slide"
          className="p-1 rounded-md bg-white/15 hover:bg-white/25 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % REEL_SLIDES.length)}
          aria-label="Next slide"
          className="p-1 rounded-md bg-white/15 hover:bg-white/25 transition-colors"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
