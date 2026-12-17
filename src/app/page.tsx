"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Plus,
  Minus,
  ThumbsUp,
  Check,
  PhoneCall,
  Star,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Pencil,
} from "lucide-react";
import {
  CATEGORIES,
  NATIVE_PRODUCTS,
  PROS,
  SERVICES,
  ServiceItem,
  getCategoryCampaign,
  getCategoryImage,
  getServiceCampaign,
  getServiceImage,
} from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { SchedulePicker } from "@/components/schedule-picker";
import { cn, formatINR } from "@/lib/utils";

const HERO_PRODUCTS = [
  {
    id: "srv-native-ro",
    tab: "Native M2 RO",
    eyebrow: "UC Native Hardware · 2-Year Guarantee",
    title: "Native M2 Smart RO",
    description:
      "10-stage RO + UV + Alkaline purifier with live app TDS telemetry and zero service cost for 2 years.",
    benefits: [
      "2-yr zero servicing",
      "Live TDS app check",
      "Same-day fitment",
    ],
    image: "/images/srv-ro-purifier.webp",
    imageAlt: "Native M2 Smart RO countertop water purifier",
    meta: "Same-day install · 4.96 ★",
    ctaLabel: "Order Purifier",
  },
  {
    id: "srv-home-security",
    tab: "Biometric Lock",
    eyebrow: "Home Security · Precision Carpentry Fit",
    title: "Native Smart Door Lock",
    description:
      "Biometric fingerprint unlock, 2K video doorbell pairing, and concealed mortise fitting in one visit.",
    benefits: [
      "0.3s print unlock",
      "2K doorbell alert",
      "180-day warranty",
    ],
    image: "/images/srv-smart-lock.webp",
    imageAlt: "Biometric smart door lock mounted on oak door",
    meta: "Same-day visit · 180-day warranty",
    ctaLabel: "Book Install",
  },
  {
    id: "srv-ac-foam",
    tab: "Foam-Jet AC",
    eyebrow: "Appliance Care · Fixed Rate",
    title: "Foam-Jet AC Service",
    description:
      "Deep coil jet wash with zero-drip containment cover for quieter, colder airflow in 45 minutes.",
    benefits: [
      "Zero-drip jacket",
      "120-bar coil wash",
      "30-day warranty",
    ],
    image: "/images/native-ac.webp",
    imageAlt: "Minimalist white split air conditioner with cool airflow",
    meta: "35 min ETA · 30-day warranty",
    ctaLabel: "Book Service",
  },
];

const OUR_PROMISES = [
  "Trained & experienced professionals",
  "Vetted & background-verified",
  "Transparent & fixed pricing",
  "Unconditional warranty on all repair jobs",
];

const VALUE_BUNDLES = [
  {
    id: "bundle-summer",
    headline: "TWO-IN-ONE APPLIANCE CARE",
    badge: "Save ₹100",
    title: "AC Service + RO Purifier Check",
    subtitle: "Restore silent cooling airflow and clean drinking water in one coordinated visit.",
    serviceIds: ["srv-ac-foam", "srv-ro-service"],
    bundlePrice: 798,
    originalPrice: 898,
    savings: 100,
    image: "/images/srv-ro-purifier.webp",
    surfaceBg: "bg-[#EFF6FB]",
    borderColor: "border-[#C7DFEF]",
    accentText: "text-[#165A82]",
    dividerColor: "border-[#C7DFEF]",
    ctaText: "text-[#114666]",
  },
  {
    id: "bundle-salon",
    headline: "EVENING HOME SPA COMBO",
    badge: "Save ₹200",
    title: "Facial + Spa & Waxing at Home",
    subtitle: "Relaxing dermal radiance ritual using sealed monodose kits in your living space.",
    serviceIds: ["srv-salon-clinical", "srv-womens-spa"],
    bundlePrice: 1698,
    originalPrice: 1898,
    savings: 200,
    image: "/images/cat-salon.webp",
    surfaceBg: "bg-[#FBF3EF]",
    borderColor: "border-[#EAD3C8]",
    accentText: "text-[#9E4537]",
    dividerColor: "border-[#EAD3C8]",
    ctaText: "text-[#8A392D]",
  },
  {
    id: "bundle-shield",
    headline: "COMPLETE HOME RESET",
    badge: "Save ₹400",
    title: "Full Home Cleaning + Pest-Proofing",
    subtitle: "Machine-scrubbed rooms paired with odourless termite and pest protection.",
    serviceIds: ["srv-full-home-clean", "srv-pest-proofing"],
    bundlePrice: 3898,
    originalPrice: 4298,
    savings: 400,
    image: "/images/srv-deep-clean.webp",
    surfaceBg: "bg-[#EFF7F3]",
    borderColor: "border-[#C9E1D3]",
    accentText: "text-[#19664C]",
    dividerColor: "border-[#C9E1D3]",
    ctaText: "text-[#13513C]",
  },
];

const REVIEWS = [
  {
    id: "hr-1",
    category: "appliances",
    author: "Siddharth Rao",
    locality: "Indiranagar, Bengaluru",
    service: "Foam-Jet AC Service",
    headline: "A clean, thoughtful repair",
    rating: "5.0",
    quote:
      "Very polite technician. Put a neat cover under the AC so not a single drop fell on our sofa. Cooling improved right away.",
    helpful: 24,
  },
  {
    id: "hr-2",
    category: "womens-salon",
    author: "Kavya Menon",
    locality: "Bandra West, Mumbai",
    service: "Facial & Pedicure at Home",
    headline: "Comfort without leaving home",
    rating: "5.0",
    quote:
      "My mother and I booked together at home. Everything was sealed, clean, and much easier than going out in traffic.",
    helpful: 31,
  },
  {
    id: "hr-3",
    category: "cleaning-pest",
    author: "Rohan Verma",
    locality: "Gurugram",
    service: "Water Tank & Bathroom Clean",
    headline: "A thorough clean, done right",
    rating: "4.9",
    quote:
      "They cleaned our overhead water tank thoroughly and showed before-and-after photos. Honest pricing and right on time.",
    helpful: 19,
  },
  {
    id: "hr-4",
    category: "trades",
    author: "Arjun Kapoor",
    locality: "Jubilee Hills, Hyderabad",
    service: "Smart Lock & Bell Setup",
    headline: "Security made simple",
    rating: "5.0",
    quote:
      "Installed our video doorbell and smart door lock neatly, then patiently showed my parents how to use the keypad.",
    helpful: 15,
  },
];

const REVIEW_DISTRIBUTION = [
  { stars: 5, pct: 92 },
  { stars: 4, pct: 6 },
  { stars: 3, pct: 1 },
  { stars: 2, pct: 0.5 },
  { stars: 1, pct: 0.5 },
];

const FAQS = [
  {
    q: "Can I schedule a service for any future date and exact time?",
    a: "Yes. You can pick Today, Tomorrow, or open the Calendar to choose any future date, and pick either a preset slot or any exact custom time between 7:00 AM and 9:30 PM.",
  },
  {
    q: "How do I know the visiting expert is safe and verified?",
    a: "All professionals undergo police background verification and hands-on skill certification. You also receive a 4-digit start code before arrival so work begins only with your permission.",
  },
  {
    q: "Can I pay after the work is completed?",
    a: "Yes. You can pay online via UPI or card at checkout, or choose Pay After Service and settle only once the job is checked to your satisfaction.",
  },
  {
    q: "What if I need to reschedule or cancel my booking?",
    a: "You can reschedule or cancel free of charge up to 2 hours before your scheduled time directly from the Bookings page or by calling 1800-123-4567.",
  },
  {
    q: "Are cleaning supplies and salon products included in the price?",
    a: "Yes. Salon specialists bring sealed single-use product kits and sterilized tools, and cleaning teams carry all rotary machines and safe cleaning solutions.",
  },
];

const ESTIMATOR_IDS = [
  "srv-ac-foam",
  "srv-full-home-clean",
  "srv-salon-clinical",
  "srv-water-tank",
];

const SERVICE_DIRECTORY = CATEGORIES.map((category) => ({
  category,
  campaign: getCategoryCampaign(category.slug),
  services: SERVICES.filter((service) => service.categorySlug === category.slug),
})).filter((group) => group.services.length > 0);

export default function HomePage() {
  const router = useRouter();
  const {
    setBookingModalService,
    setCartDrawerOpen,
    selectedDay,
    selectedSlot,
    quickAddService,
    getServiceQuantity,
    adjustServiceQuantity,
    addToCart,
    showToast,
  } = useBooking();

  // Hero Minimalist Product Spotlight State
  const [heroIdx, setHeroIdx] = useState(0);
  const activeHeroSpec = HERO_PRODUCTS[heroIdx] ?? HERO_PRODUCTS[0];
  const activeHeroService = useMemo(
    () => SERVICES.find((s) => s.id === activeHeroSpec.id) ?? SERVICES[0],
    [activeHeroSpec.id]
  );

  // Price & Schedule Calculator State
  const [estServiceId, setEstServiceId] = useState(ESTIMATOR_IDS[0]);
  const estService = useMemo(
    () => SERVICES.find((s) => s.id === estServiceId) ?? SERVICES[0],
    [estServiceId]
  );
  const [estVariantId, setEstVariantId] = useState(estService.variants[0]?.id ?? "");
  const [estAddonIds, setEstAddonIds] = useState<string[]>([]);

  const handleSelectEstService = (id: string) => {
    setEstServiceId(id);
    const next = SERVICES.find((s) => s.id === id) ?? SERVICES[0];
    setEstVariantId(next.variants[0]?.id ?? "");
    setEstAddonIds([]);
  };

  const estVariant =
    estService.variants.find((v) => v.id === estVariantId) ?? estService.variants[0];
  const estAddons = estService.addons.filter((a) => estAddonIds.includes(a.id));
  const estTotal =
    estService.price +
    (estVariant?.priceDelta ?? 0) +
    estAddons.reduce((sum, a) => sum + a.price, 0);
  const estDuration = estService.durationMins + (estVariant?.durationDeltaMins ?? 0);

  const handleAddBundle = (bundle: (typeof VALUE_BUNDLES)[number]) => {
    bundle.serviceIds.forEach((sid) => {
      const srv = SERVICES.find((x) => x.id === sid);
      if (srv) {
        const firstVar = srv.variants[0];
        addToCart({
          serviceId: srv.id,
          slug: srv.slug,
          title: srv.title,
          code: srv.code,
          variantId: firstVar.id,
          variantLabel: firstVar.label,
          addonIds: [],
          addonLabels: [],
          unitPrice: srv.price + firstVar.priceDelta,
          durationMins: srv.durationMins,
          quantity: 1,
        });
      }
    });
    showToast(`Added "${bundle.title}" (Saved ${formatINR(bundle.savings)})`);
  };

  const renderQtyButton = (srvId: string, onQuickAdd: () => void, onAdjust: (d: number) => void) => {
    const qty = getServiceQuantity(srvId);
    if (qty > 0) {
      return (
        <div className="inline-flex items-center rounded-lg bg-zinc-900 text-white">
          <button
            type="button"
            onClick={() => onAdjust(-1)}
            aria-label="Decrease quantity"
            className="px-2.5 py-2 hover:bg-zinc-800 rounded-l-lg transition-colors"
          >
            <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
          <span className="px-2.5 text-sm font-semibold tabular-nums">{qty}</span>
          <button
            type="button"
            onClick={() => onAdjust(1)}
            aria-label="Increase quantity"
            className="px-2.5 py-2 hover:bg-zinc-800 rounded-r-lg transition-colors"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      );
    }
    return (
      <button
        type="button"
        onClick={onQuickAdd}
        className="dock-spring px-4 py-2 rounded-lg bg-zinc-900 hover:bg-blue-600 hover:-translate-y-0.5 text-white text-xs sm:text-sm font-semibold"
      >
        + Add
      </button>
    );
  };

  return (
    <div className="bg-[#faf8f4] text-zinc-900 pb-8">
      {/* ================================================================= */}
      {/* 1. MINIMALIST PRODUCT HERO + INTEGRATED 1-ROW PROMISES            */}
      {/* ================================================================= */}
      <section
        id="hero-stage"
        className="border-b border-[#e6e2da] bg-[#faf8f4]"
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 py-7 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left: Minimalist Product Spotlight */}
            <div key={activeHeroSpec.id} className="lg:col-span-5 space-y-4 sm:space-y-5 animate-reel-in">
              <div
                role="tablist"
                aria-label="Featured flagship products"
                className="inline-flex flex-wrap gap-1 rounded-xl border border-[#e6e2da] bg-white p-1"
              >
                {HERO_PRODUCTS.map((item, idx) => {
                  const active = idx === heroIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setHeroIdx(idx)}
                      className={cn(
                        "dock-spring px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap",
                        active
                          ? "bg-zinc-900 text-white"
                          : "text-zinc-600 hover:text-zinc-950 hover:bg-[#faf8f4]"
                      )}
                    >
                      {item.tab}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  {activeHeroSpec.eyebrow}
                </p>
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] tracking-tight text-zinc-950">
                  {activeHeroSpec.title}
                </h1>
                <p className="text-sm text-zinc-600 leading-relaxed max-w-md">
                  {activeHeroSpec.description}
                </p>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
                <span className="text-2xl font-semibold tabular-nums text-zinc-950">
                  {formatINR(activeHeroService.price)}
                </span>
                {activeHeroService.originalPrice && (
                  <span className="text-sm line-through tabular-nums text-zinc-400">
                    {formatINR(activeHeroService.originalPrice)}
                  </span>
                )}
                <span className="text-xs text-zinc-500">· {activeHeroSpec.meta}</span>
              </div>

              {/* Compact Product-Benefit Row */}
              <div
                aria-label="Product benefits"
                className="flex flex-wrap items-center gap-1.5 sm:gap-2"
              >
                {activeHeroSpec.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#e6e2da] bg-white text-[11px] sm:text-xs font-medium text-zinc-800"
                  >
                    <Check
                      className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                      strokeWidth={2}
                    />
                    <span className="whitespace-nowrap">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    quickAddService(activeHeroService);
                    setCartDrawerOpen(true);
                  }}
                  className="dock-spring group px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-blue-600 hover:-translate-y-0.5 text-white text-sm font-semibold inline-flex items-center gap-2"
                >
                  {activeHeroSpec.ctaLabel}
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                    strokeWidth={1.5}
                  />
                </button>
                <Link
                  href={`/services/${activeHeroService.slug}`}
                  className="dock-spring px-5 py-2.5 rounded-xl border border-[#e6e2da] bg-white hover:border-zinc-900 hover:-translate-y-0.5 text-zinc-900 text-sm font-semibold"
                >
                  View Specs
                </Link>
              </div>
            </div>

            {/* Right: Uncluttered Interactive Product Frame */}
            <div className="lg:col-span-7">
              <Link
                href={`/services/${activeHeroService.slug}`}
                className="studio-card group block overflow-hidden aspect-[16/10] sm:aspect-[16/9] relative"
              >
                <Image
                  key={activeHeroSpec.image}
                  src={activeHeroSpec.image}
                  alt={activeHeroSpec.imageAlt}
                  loading="eager"
                  fill
                  priority
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute bottom-4 right-4 px-3.5 py-2 rounded-xl ios-glass border border-white/80 text-xs font-semibold text-zinc-900 inline-flex items-center gap-1.5">
                  Explore {activeHeroSpec.tab} <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Simple, scannable trust promises */}
        <div className="border-t border-[#e6e2da] bg-white/70 py-4 sm:py-5">
          <div className="mx-auto grid max-w-7xl gap-3 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-[140px_repeat(4,minmax(0,1fr))] lg:items-center lg:gap-0 lg:px-8">
            <h2 className="font-serif text-lg text-zinc-950 sm:col-span-2 lg:col-span-1">Our promises</h2>
            {OUR_PROMISES.map((promise, index) => (
              <div key={promise} className={cn("flex min-h-11 items-center gap-2.5 text-sm leading-snug text-zinc-700", index > 0 && "lg:border-l lg:border-zinc-200 lg:pl-5", index < 3 && "lg:pr-4")}>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                </span>
                <span>{promise}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. SCHEDULE AND SERVICE BROWSER                                  */}
      {/* ================================================================= */}
      <ServiceDirectory />
      <NativeHardwareSection />
      {/* Keep scheduling directly before the customer reviews. */}
      <section
        id="schedule-calculator"
        className="scroll-mt-20 bg-white py-8 sm:py-12"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 sm:mb-12 max-w-2xl">
            <h2 className="font-sans text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950">
              Schedule for any date or time
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600">
              Pick a service, then choose the date and arrival time that suit you.
            </p>
          </div>

          <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.75fr)] lg:gap-6">
            <div className="rounded-[28px] border border-zinc-200/80 bg-white p-5 shadow-[0_18px_50px_-38px_rgba(0,0,0,0.3)] sm:p-8 lg:p-9">
              <div className="space-y-8 sm:space-y-10">
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-sm font-semibold text-white">1</span>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-950">Choose a service</h3>
                      <p className="mt-0.5 text-xs text-zinc-500">Select what you need help with</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {ESTIMATOR_IDS.map((id) => {
                      const service = SERVICES.find((item) => item.id === id);
                      if (!service) return null;
                      const selected = estServiceId === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => handleSelectEstService(id)}
                          className={cn(
                            "group flex min-h-[82px] items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200",
                            selected
                              ? "border-blue-500 bg-blue-50/70 ring-4 ring-blue-500/10"
                              : "border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50"
                          )}
                        >
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-zinc-900">{service.title}</span>
                            <span className="mt-1 block text-xs text-zinc-500">From {formatINR(service.price)}</span>
                          </span>
                          <span className={cn(
                            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                            selected ? "border-blue-600 bg-blue-600 text-white" : "border-zinc-300 bg-white text-transparent group-hover:border-zinc-400"
                          )}>
                            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-zinc-100 pt-7 sm:pt-8">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-sm font-semibold text-white">2</span>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-950">Choose a date &amp; time</h3>
                      <p className="mt-0.5 text-xs text-zinc-500">Same day, later this week, or a date that works for you</p>
                    </div>
                  </div>
                  <SchedulePicker compact />
                </div>
              </div>
            </div>

            <aside className="flex h-full flex-col justify-between overflow-hidden rounded-[28px] bg-[#1d1d1f] p-6 text-white shadow-[0_24px_60px_-32px_rgba(0,0,0,0.45)] sm:p-8 lg:sticky lg:top-24">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-zinc-400">Booking summary</p>
                  <h3 className="mt-2 font-sans text-xl font-semibold tracking-tight">Your visit</h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-blue-300">
                  <CalendarDays className="h-5 w-5" strokeWidth={1.7} />
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 sm:p-5">
                <p className="text-xs text-zinc-400">Selected service</p>
                <p className="mt-1.5 text-base font-semibold text-white">{estService.title}</p>
                <div className="mt-5 space-y-4 border-t border-white/10 pt-4 text-sm">
                  <div className="flex items-start gap-3">
                    <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                    <div><p className="text-xs text-zinc-400">Date</p><p className="mt-0.5 font-medium text-white">{selectedDay}</p></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                    <div><p className="text-xs text-zinc-400">Arrival time</p><p className="mt-0.5 font-medium text-white">{selectedSlot}</p></div>
                  </div>
                </div>
              </div>

              <div className="my-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-zinc-400">Estimated total</p>
                  <p className="mt-1 text-xs text-zinc-500">About {estDuration} min</p>
                </div>
                <span className="text-3xl font-semibold tracking-tight tabular-nums text-white">
                  {formatINR(estTotal)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  addToCart({
                    serviceId: estService.id,
                    slug: estService.slug,
                    title: estService.title,
                    code: estService.code,
                    variantId: estVariant.id,
                    variantLabel: estVariant.label,
                    addonIds: estAddons.map((addon) => addon.id),
                    addonLabels: estAddons.map((addon) => addon.label),
                    unitPrice: estTotal,
                    durationMins: estDuration,
                    quantity: 1,
                  });
                  router.push("/checkout");
                }}
                className="group w-full rounded-xl bg-blue-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300/40"
              >
                Continue to checkout <ArrowRight className="ml-1 inline h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </aside>
          </div>
        </div>
      </section>
      <CustomerReviewsSection />
      <VerifiedExpertsSection />
      <FaqSection />

    </div>
  );
}

function ServiceDirectory() {
  const [showAllCategories, setShowAllCategories] = useState(false);

  return (
    <div id="categories-stage" className="bg-[#f5f3ef] py-10 sm:py-14">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-zinc-200 pb-5 sm:mb-7 sm:pb-6">
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">Explore our services</h2>
          {showAllCategories ? (
            <button type="button" onClick={() => setShowAllCategories(false)} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#bd795b] transition hover:text-zinc-950">Show less <ArrowRight className="h-4 w-4 rotate-180" /></button>
          ) : (
            <button type="button" onClick={() => setShowAllCategories(true)} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#bd795b] transition hover:text-zinc-950">View all <ArrowRight className="h-4 w-4" /></button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {SERVICE_DIRECTORY.slice(0, showAllCategories ? SERVICE_DIRECTORY.length : 6).map(({ category, services: categoryServices }, index) => {
            const cardSurface = [
              "bg-[#f3efeb]",
              "bg-[#f2eee7]",
              "bg-[#eff0ed]",
              "bg-[#eef2ef]",
              "bg-[#f2eee7]",
              "bg-[#f0efec]",
              "bg-[#edf1f3]",
              "bg-[#f0eff3]",
              "bg-[#f2f0e9]",
            ][index];
            const categoryImage = getCategoryImage(category.slug);
            return (
              <Link
                key={category.slug}
                href={`/services?category=${category.slug}`}
                className={cn("group relative flex min-h-[132px] items-center justify-between gap-2 overflow-hidden rounded-[18px] border border-zinc-200/80 p-3.5 text-left text-zinc-950 transition duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_14px_28px_-20px_rgba(0,0,0,0.18)] sm:min-h-[150px] sm:rounded-[20px] sm:p-5 lg:min-h-[176px] lg:p-6", cardSurface)}
              >
                <span aria-hidden="true" className="absolute inset-y-0 right-0 w-[46%] bg-white/55" style={{ clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0 100%)" }} />
                <span className="relative z-10 min-w-0 flex-1 py-1">
                  <span className="line-clamp-2 block max-w-[12rem] text-[13px] font-semibold leading-snug tracking-tight sm:text-base">{category.name}</span>
                  <span className="mt-2 block text-[10px] font-medium text-zinc-500 sm:text-xs">{categoryServices.length} services</span>
                </span>
                <span className="relative z-10 h-[82px] w-[42%] max-w-[250px] shrink-0 overflow-hidden rounded-xl bg-white shadow-[0_8px_18px_-12px_rgba(0,0,0,0.24)] transition duration-500 group-hover:scale-[1.03] sm:h-[104px] lg:h-[128px] lg:rounded-2xl">
                  <Image src={categoryImage} alt="" fill sizes="(min-width: 640px) 180px, 42vw" className="object-cover" />
                </span>
                <span aria-hidden="true" className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-zinc-800 opacity-0 shadow-sm transition group-hover:opacity-100 sm:bottom-4 sm:right-4">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function CustomerReviewsSection() {
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});
  const [activeReviewPage, setActiveReviewPage] = useState(0);
  const [submittedReviews, setSubmittedReviews] = useState<typeof REVIEWS>([]);
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);
  const [reviewName, setReviewName] = useState("");
  const [reviewHeadline, setReviewHeadline] = useState("");
  const [reviewQuote, setReviewQuote] = useState("");
  const [reviewRating, setReviewRating] = useState("5.0");
  const [reviewNotice, setReviewNotice] = useState("");
  const allReviews = [...submittedReviews, ...REVIEWS];
  const reviewPageCount = Math.ceil(allReviews.length / 4);
  const reviewsToShow = allReviews.slice(activeReviewPage * 4, activeReviewPage * 4 + 4);
  const showPreviousReviews = () => setActiveReviewPage((page) => (page + reviewPageCount - 1) % reviewPageCount);
  const showNextReviews = () => setActiveReviewPage((page) => (page + 1) % reviewPageCount);

  const handleReviewSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newReview = {
      id: `local-review-${Date.now()}`,
      category: "",
      author: reviewName.trim(),
      locality: "Bengaluru",
      service: "Home service",
      headline: reviewHeadline.trim(),
      rating: reviewRating,
      quote: reviewQuote.trim(),
      helpful: 0,
    };
    setSubmittedReviews((previous) => [newReview, ...previous]);
    setActiveReviewPage(0);
    setIsReviewFormOpen(false);
    setReviewName("");
    setReviewHeadline("");
    setReviewQuote("");
    setReviewNotice("Your review is now shown in this preview.");
  };

  return (
    <section id="reviews-stage" className="scroll-mt-20 border-y border-[#e8dfd5] bg-[#f5f1ec] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-5 sm:mb-8">
          <div>
            <h2 className="font-sans text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">Good work speaks for itself.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-600">Thoughtful service, shared by the people who invited us into their homes.</p>
        </div>

        <div className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(250px,0.82fr)_minmax(0,1fr)]">
          <aside className="order-first row-span-2 flex h-full flex-col justify-between rounded-[28px] border border-white/80 bg-white p-5 shadow-[0_20px_55px_-40px_rgba(45,35,27,0.38)] sm:p-6 lg:order-none">
            <div>
              <p className="text-xs font-medium text-zinc-500">Overall rating</p>
              <div className="mt-4 flex items-end gap-3">
                <p className="font-sans text-6xl font-semibold leading-none tracking-tight text-zinc-950">4.94</p>
                <p className="pb-1 text-xs leading-relaxed text-zinc-500">out of 5<br />12,48,000+ reviews</p>
              </div>
              <div className="mt-4 flex gap-1 text-amber-500" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="h-5 w-5 fill-current" />)}
              </div>
              <div className="mt-7 space-y-3" aria-label="Review rating distribution">
                {REVIEW_DISTRIBUTION.map((item) => (
                  <div key={item.stars} className="flex items-center gap-2.5 text-xs text-zinc-500">
                    <span className="w-2">{item.stars}</span><Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-100"><span className="block h-full rounded-full bg-zinc-900" style={{ width: `${item.pct}%` }} /></span>
                    <span className="w-8 text-right">{item.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <button type="button" onClick={() => { setIsReviewFormOpen((open) => !open); setReviewNotice(""); }} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 px-4 text-sm font-semibold text-zinc-900 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white">
                <Pencil className="h-4 w-4" /> {isReviewFormOpen ? "Close form" : "Write a review"}
              </button>
              {reviewNotice && <p role="status" className="mt-3 text-xs text-emerald-700">{reviewNotice}</p>}
            </div>

            {isReviewFormOpen && (
              <form onSubmit={handleReviewSubmit} className="mt-5 grid gap-3 border-t border-zinc-100 pt-5">
                <input required value={reviewName} onChange={(event) => setReviewName(event.target.value)} placeholder="Your name" aria-label="Your name" className="h-10 rounded-xl border border-zinc-200 px-3 text-sm outline-none transition focus:border-zinc-500" />
                <select value={reviewRating} onChange={(event) => setReviewRating(event.target.value)} aria-label="Your rating" className="h-10 rounded-xl border border-zinc-200 bg-white px-3 text-sm outline-none transition focus:border-zinc-500">
                  {["5.0", "4.0", "3.0", "2.0", "1.0"].map((rating) => <option key={rating} value={rating}>{rating} stars</option>)}
                </select>
                <input required value={reviewHeadline} onChange={(event) => setReviewHeadline(event.target.value)} placeholder="Review headline" aria-label="Review headline" className="h-10 rounded-xl border border-zinc-200 px-3 text-sm outline-none transition focus:border-zinc-500" />
                <textarea required value={reviewQuote} onChange={(event) => setReviewQuote(event.target.value)} placeholder="Tell us about your experience" aria-label="Review details" rows={3} className="resize-y rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none transition focus:border-zinc-500" />
                <p className="text-xs text-zinc-500">Your review will appear in this page preview.</p>
                <button type="submit" className="rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700">Add review</button>
              </form>
            )}
          </aside>

          {reviewsToShow.map((review, index) => {
            const hasVoted = Boolean(helpfulVotes[review.id]);
            return (
              <article key={review.id} className={cn("flex min-h-[218px] flex-col justify-between rounded-[26px] border border-white/80 bg-white p-4 shadow-[0_18px_42px_-32px_rgba(45,35,27,0.34)] transition-transform duration-300 hover:-translate-y-1 sm:p-5", index === 0 && "lg:rotate-[-1deg]", index === 1 && "lg:rotate-[1deg]", index === 2 && "lg:rotate-[1deg]", index === 3 && "lg:rotate-[-1deg]")}>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-[11px] font-semibold text-white">{review.author.split(" ").map((part) => part[0]).join("")}</span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-zinc-950">{review.author}</p>
                        <p className="mt-0.5 flex items-center gap-1 text-[10px] text-zinc-500"><ShieldCheck className="h-3 w-3 text-emerald-600" /> Verified customer · {review.locality}</p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-zinc-900"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {review.rating}</span>
                  </div>
                  <div className="mt-3 flex gap-0.5 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="h-3 w-3 fill-current" />)}
                  </div>
                  <h3 className="mt-2 text-base font-semibold tracking-tight text-zinc-950">{review.headline}</h3>
                  <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-zinc-600">“{review.quote}”</p>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-2.5">
                  <span className="truncate rounded-full bg-zinc-100 px-2.5 py-1 text-[10px] font-medium text-zinc-600">{review.service}</span>
                  <button
                    type="button"
                    aria-pressed={hasVoted}
                    onClick={() => setHelpfulVotes((previous) => ({ ...previous, [review.id]: !previous[review.id] }))}
                    className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition", hasVoted ? "bg-blue-50 text-blue-700" : "text-zinc-600 hover:bg-zinc-100")}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" /> Helpful {review.helpful + (hasVoted ? 1 : 0)}
                  </button>
                </div>
              </article>
              );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">Showing {String(activeReviewPage * 4 + 1).padStart(2, "0")}–{String(Math.min(activeReviewPage * 4 + 4, allReviews.length)).padStart(2, "0")} of {String(allReviews.length).padStart(2, "0")} · 98% of visits arrive on time</p>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous four reviews" onClick={showPreviousReviews} className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-700 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"><ChevronLeft className="h-4 w-4" /></button>
            <button type="button" aria-label="Next four reviews" onClick={showNextReviews} className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-700 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

function VerifiedExpertsSection() {
  const expertPortraits = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
  ];
  const galleryPortraits = [
    "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
    "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
  ];

  const renderExpert = (pro: (typeof PROS)[number], index: number) => (
    <Link
      key={pro.id}
      href={`/pros/${pro.id}`}
      aria-label={`Meet ${pro.name}, ${pro.role}, rated ${pro.rating} out of 5`}
      className={cn("group relative block aspect-[0.82] overflow-hidden rounded-[14px] bg-zinc-200 shadow-[0_14px_34px_-24px_rgba(0,0,0,0.34)] transition duration-300 hover:z-10 hover:-translate-y-1 hover:shadow-[0_20px_42px_-22px_rgba(0,0,0,0.34)] md:w-full", index % 2 === 0 ? "md:translate-y-5" : "md:-translate-y-5")}
    >
      <img
        src={expertPortraits[index % expertPortraits.length]}
        alt=""
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-[center_38%] transition duration-500 group-hover:scale-105"
      />
      <span className="sr-only">{pro.name} · {pro.role} · {pro.rating} stars</span>
    </Link>
  );
  const renderGalleryPortrait = (src: string, index: number) => (
    <div key={src} aria-hidden="true" className={cn("group hidden aspect-[0.82] overflow-hidden rounded-[14px] bg-zinc-200 shadow-[0_14px_34px_-24px_rgba(0,0,0,0.28)] lg:block", index % 2 === 0 ? "lg:-translate-y-5" : "lg:translate-y-5")}>
      <img src={src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="h-full w-full object-cover object-[center_38%] transition duration-500 group-hover:scale-105" />
    </div>
  );

  return (
    <section id="experts-stage" className="scroll-mt-20 bg-[#efefed] py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-7 py-4 md:min-h-[390px] md:grid-cols-[minmax(120px,0.72fr)_minmax(300px,1.6fr)_minmax(120px,0.72fr)] md:gap-5 md:py-0 lg:min-h-[430px] lg:grid-cols-[minmax(0,1fr)_minmax(390px,1.35fr)_minmax(0,1fr)] lg:gap-7">
          <div className="order-2 grid grid-cols-2 items-center gap-3 md:order-1 md:grid-cols-1 md:gap-3 lg:grid-cols-2 lg:gap-3">
            {PROS.slice(0, 2).map((pro, index) => renderExpert(pro, index))}
            {galleryPortraits.slice(0, 2).map((src, index) => renderGalleryPortrait(src, index))}
            </div>

            <div className="order-1 mx-auto max-w-xl py-3 text-center md:order-2 md:py-0">
              <h2 className="font-sans text-3xl font-semibold leading-[1.08] tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">Meet our verified experts</h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base">Skilled, background-verified professionals who bring thoughtful care to every home visit.</p>
              <Link href="#categories-stage" className="group mt-6 inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700">
                Meet our experts <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="order-3 grid grid-cols-2 items-center gap-3 md:grid-cols-1 md:gap-3 lg:grid-cols-2 lg:gap-3">
              {PROS.slice(2, 4).map((pro, index) => renderExpert(pro, index + 2))}
              {galleryPortraits.slice(2, 4).map((src, index) => renderGalleryPortrait(src, index + 2))}
            </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section id="faq-stage" className="scroll-mt-20 border-t border-[#e8dfd5] bg-[#faf8f5] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            <h2 className="font-sans text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">A few helpful answers</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600">The details that make booking a home service feel simple.</p>
          </div>
          <Link href="/services" className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-800 transition hover:border-zinc-950 hover:text-zinc-950">
            Explore services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(250px,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
          <div className="rounded-2xl border border-[#e8dfd5] bg-white p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">Home services in Bangalore</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">Book salon and spa, cleaning, appliance repair, electricians, plumbers, carpenters, painting and more. Trained professionals come to your home at a time you choose, with secure payment and support when you need it.</p>
            <div className="mt-5 flex items-center gap-3 border-t border-zinc-100 pt-4 text-xs text-zinc-600"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Verified professionals · Clear pricing</div>
          </div>

        <div className="divide-y divide-zinc-200 rounded-2xl border border-[#e8dfd5] bg-white px-4 sm:px-6">
          {FAQS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  id={`faq-question-${idx}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="flex min-h-[64px] w-full items-center justify-between gap-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold leading-relaxed text-zinc-900 sm:text-base">{item.q}</span>
                  <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-all duration-200", isOpen && "rotate-45 border-zinc-950 bg-zinc-950 text-white")}>
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div id={`faq-answer-${idx}`} role="region" aria-labelledby={`faq-question-${idx}`} className={cn("grid transition-[grid-template-rows,opacity] duration-300", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-4 pr-10 text-sm leading-relaxed text-zinc-600">{item.a}</p>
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

function NativeHardwareSection() {
  return (
    <section id="hardware-stage" className="scroll-mt-20 bg-white py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 max-w-2xl sm:mb-12">
          <h2 className="font-sans text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">Native hardware &amp; helpline</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">Thoughtfully designed hardware, installed by trained professionals.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {NATIVE_PRODUCTS.map((product) => (
            <article key={product.id} className="flex flex-col justify-between gap-5 rounded-[24px] border border-[#D8D4C9] bg-white p-5 sm:p-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">{product.code}</p>
                <h3 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-zinc-950">{product.name}</h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-600">{product.tagline}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {product.specs.map((spec) => <span key={spec} className="rounded-full bg-[#f5f5f7] px-3 py-1.5 text-xs text-zinc-600">{spec}</span>)}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-5">
                <div><span className="text-xl font-semibold tabular-nums text-zinc-950">{formatINR(product.price)}</span><span className="ml-2 text-xs font-medium text-emerald-700">{product.warrantyYears}-year warranty</span></div>
                <Link href="/services/native-m2-smart-ro" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-700 transition hover:text-blue-600">View product <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-5 rounded-[24px] border border-[#D8D4C9] bg-white p-5 sm:p-7">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-zinc-950 text-white"><PhoneCall className="h-5 w-5" /></span>
            <div><h3 className="text-sm font-semibold text-zinc-950 sm:text-base">Need a hand with your booking?</h3><p className="mt-1 text-xs text-zinc-600 sm:text-sm">Daily, 7 AM–10 PM · Toll-free 1800-123-4567</p></div>
          </div>
          <Link href="/bookings" className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700">Manage bookings <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
