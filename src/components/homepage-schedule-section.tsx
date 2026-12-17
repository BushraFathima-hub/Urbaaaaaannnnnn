"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { SERVICES, getServiceImage } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { SchedulePicker } from "@/components/schedule-picker";
import { cn, formatINR } from "@/lib/utils";

const ESTIMATOR_IDS = [
  "srv-ac-foam",
  "srv-full-home-clean",
  "srv-salon-clinical",
  "srv-water-tank",
];

function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (!hours) return `${minutes} min`;
  return remainder
    ? `${hours} hr ${remainder} min`
    : `${hours} ${hours === 1 ? "hr" : "hrs"}`;
}

export function HomepageScheduleSection() {
  const router = useRouter();
  const {
    addToCart,
    setCartDrawerOpen,
    selectedDay,
    selectedSlot,
    showToast,
  } = useBooking();

  const [estServiceId, setEstServiceId] = useState(ESTIMATOR_IDS[0]);
  const estService = useMemo(
    () => SERVICES.find((s) => s.id === estServiceId) ?? SERVICES[0],
    [estServiceId]
  );
  const [estVariantId, setEstVariantId] = useState(
    estService.variants[0]?.id ?? ""
  );
  const [estAddonIds, setEstAddonIds] = useState<string[]>([]);
  const [scheduleExpanded, setScheduleExpanded] = useState(false);

  const handleSelectService = (id: string) => {
    setEstServiceId(id);
    const next = SERVICES.find((s) => s.id === id) ?? SERVICES[0];
    setEstVariantId(next.variants[0]?.id ?? "");
    setEstAddonIds([]);
  };

  const toggleAddon = (id: string) => {
    setEstAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const estVariant =
    estService.variants.find((v) => v.id === estVariantId) ??
    estService.variants[0];
  const estAddons = estService.addons.filter((a) => estAddonIds.includes(a.id));
  const estTotal =
    estService.price +
    (estVariant?.priceDelta ?? 0) +
    estAddons.reduce((sum, a) => sum + a.price, 0);
  const estDuration =
    estService.durationMins + (estVariant?.durationDeltaMins ?? 0);

  const handleBook = (goCheckout: boolean) => {
    addToCart({
      serviceId: estService.id,
      slug: estService.slug,
      title: estService.title,
      code: estService.code,
      variantId: estVariant.id,
      variantLabel: estVariant.label,
      addonIds: estAddons.map((a) => a.id),
      addonLabels: estAddons.map((a) => a.label),
      unitPrice: estTotal,
      durationMins: estDuration,
      quantity: 1,
    });
    if (goCheckout) {
      router.push("/checkout");
    } else {
      showToast(`Added ${estService.title} to booking`);
      setCartDrawerOpen(true);
    }
  };

  return (
    <section
      id="schedule-calculator"
      className="scroll-mt-20 bg-white py-10 sm:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] lg:gap-10">
          {/* Left: Editorial Overview + Live Selected Service Preview */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="max-w-xl">
              <h2 className="font-sans text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                Schedule for any date or time
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
                Pick a service, customize your package, and lock your exact arrival window.
              </p>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-[#e6e2da] bg-[#faf8f4]">
              <Link
                href={`/services/${estService.slug}`}
                className="group relative block aspect-[16/9] overflow-hidden border-b border-[#e6e2da] bg-zinc-100"
              >
                <Image
                  key={estService.id}
                  src={getServiceImage(estService)}
                  alt={estService.title}
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                  <span className="rounded-full ios-glass border border-white/80 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    {estService.etaLabel}
                  </span>
                  <span className="rounded-full ios-glass border border-white/80 px-2.5 py-1 text-[11px] font-semibold text-zinc-900">
                    ★ {estService.rating} ·{" "}
                    {estService.reviewCount.toLocaleString("en-IN")} reviews
                  </span>
                </div>
              </Link>

              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                      {estService.categoryName}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-zinc-950">
                      {estService.title}
                    </h3>
                  </div>
                  <Link
                    href={`/services/${estService.slug}`}
                    className="shrink-0 rounded-full border border-[#dcd6ca] bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-950"
                  >
                    Full details
                  </Link>
                </div>

                <p className="text-sm leading-relaxed text-zinc-600">
                  {estService.subtitle}
                </p>

                <ul className="space-y-2 border-t border-[#e6e2da] pt-4">
                  {estService.checklist.slice(0, 3).map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        strokeWidth={2}
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Booking Panel matching Service Detail Page design */}
          <div className="overflow-hidden rounded-[24px] border border-zinc-200 bg-white">
            <div className="border-b border-zinc-100 px-5 py-5 sm:px-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                    At-home service
                  </p>
                  <h3 className="mt-1 font-sans text-lg font-semibold tracking-tight text-zinc-950">
                    Make it yours
                  </h3>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-[11px] text-zinc-500">Starting at</div>
                  <div className="text-xl font-semibold tracking-tight tabular-nums text-zinc-950">
                    {formatINR(estService.price)}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  {estService.warrantyDays}-day warranty
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-zinc-500" />
                  About {formatDuration(estDuration)}
                </span>
              </div>

              <div className="mt-5" aria-label="Booking progress">
                <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Booking steps</span>
                  <span>1 of 3 · Choose, schedule, book</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <span className="h-1 rounded-full bg-zinc-950" />
                  <span
                    className={cn(
                      "h-1 rounded-full",
                      scheduleExpanded ? "bg-zinc-950" : "bg-zinc-200"
                    )}
                  />
                  <span className="h-1 rounded-full bg-zinc-200" />
                </div>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              {/* 01: Choose a service */}
              <div className="space-y-3">
                <div>
                  <p className="text-[11px] font-medium text-zinc-500">01</p>
                  <h4 className="mt-0.5 text-sm font-semibold text-zinc-950">
                    Choose a service
                  </h4>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {ESTIMATOR_IDS.map((id) => {
                    const srv = SERVICES.find((s) => s.id === id);
                    if (!srv) return null;
                    const active = srv.id === estService.id;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSelectService(srv.id)}
                        className={cn(
                          "min-h-[80px] w-full rounded-2xl border p-3 text-left transition-colors",
                          active
                            ? "border-zinc-950 bg-zinc-950 text-white shadow-[0_4px_12px_-8px_rgba(0,0,0,0.45)]"
                            : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400"
                        )}
                      >
                        <span
                          className={cn(
                            "block line-clamp-2 text-[11px] leading-snug",
                            active ? "text-zinc-300" : "text-zinc-500"
                          )}
                        >
                          {srv.title}
                        </span>
                        <span className="mt-2.5 block text-sm font-semibold tabular-nums">
                          {formatINR(srv.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 02: Package / Option */}
              {estService.variants.length > 0 && (
                <div className="space-y-3">
                  <div>
                    <p className="text-[11px] font-medium text-zinc-500">02</p>
                    <h4 className="mt-0.5 text-sm font-semibold text-zinc-950">
                      Choose your option
                    </h4>
                  </div>
                  <div
                    className={cn(
                      "grid gap-2",
                      estService.variants.length >= 3
                        ? "grid-cols-3"
                        : "grid-cols-2"
                    )}
                  >
                    {estService.variants.map((v) => {
                      const vPrice = estService.price + v.priceDelta;
                      const active = v.id === estVariant.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setEstVariantId(v.id)}
                          className={cn(
                            "min-h-[84px] w-full rounded-2xl border p-3 text-left transition-colors",
                            active
                              ? "border-zinc-950 bg-zinc-950 text-white shadow-[0_4px_12px_-8px_rgba(0,0,0,0.45)]"
                              : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400"
                          )}
                        >
                          <span
                            className={cn(
                              "block text-[11px] leading-snug",
                              active ? "text-zinc-300" : "text-zinc-500"
                            )}
                          >
                            {v.label.replace(" Apartment", "")}
                          </span>
                          <span className="mt-2.5 block text-sm font-semibold tabular-nums">
                            {formatINR(vPrice)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Optional Extras */}
              {estService.addons.length > 0 && (
                <div className="space-y-2.5">
                  <p className="text-[11px] font-medium text-zinc-500">
                    OPTIONAL EXTRAS
                  </p>
                  <div className="divide-y divide-zinc-100">
                    {estService.addons.map((addon) => {
                      const checked = estAddonIds.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          aria-pressed={checked}
                          onClick={() => toggleAddon(addon.id)}
                          className={cn(
                            "flex min-h-[60px] w-full items-center justify-between gap-3 border-b border-zinc-100 py-2.5 text-left transition-colors last:border-b-0",
                            checked
                              ? "text-zinc-950"
                              : "text-zinc-800 hover:text-zinc-950"
                          )}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              className={cn(
                                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                                checked
                                  ? "border-zinc-950 bg-zinc-950 text-white"
                                  : "border-zinc-300 bg-white text-transparent"
                              )}
                            >
                              {checked && <Check className="h-3 w-3" />}
                            </span>
                            <div>
                              <div className="text-xs sm:text-sm font-medium text-zinc-950">
                                {addon.label}
                              </div>
                              <div className="mt-0.5 text-[11px] text-zinc-500">
                                {addon.note}
                              </div>
                            </div>
                          </div>
                          <span className="shrink-0 text-sm font-medium tabular-nums text-zinc-950">
                            +{formatINR(addon.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 03: Visit Time */}
              <div className="space-y-3 border-t border-zinc-100 pt-5">
                <div>
                  <p className="text-[11px] font-medium text-zinc-500">03</p>
                  <h4 className="mt-0.5 text-sm font-semibold text-zinc-950">
                    Choose a visit time
                  </h4>
                </div>
                <button
                  type="button"
                  aria-expanded={scheduleExpanded}
                  aria-controls="homepage-booking-schedule"
                  onClick={() => setScheduleExpanded((expanded) => !expanded)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border border-zinc-200 px-4 py-3 text-left transition-colors hover:border-zinc-400"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <CalendarDays className="h-5 w-5 shrink-0 text-zinc-500" />
                    <span className="min-w-0">
                      <span className="block text-[11px] text-zinc-500">
                        Your arrival window
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-semibold text-zinc-950">
                        {selectedDay} · {selectedSlot}
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-blue-600">
                    {scheduleExpanded ? "Done" : "Change"}
                  </span>
                </button>
                {scheduleExpanded && (
                  <div
                    id="homepage-booking-schedule"
                    className="rounded-2xl bg-zinc-50 p-3 sm:p-4"
                  >
                    <SchedulePicker compact />
                  </div>
                )}
              </div>

              {/* Summary & Actions */}
              <div className="space-y-4 border-t border-zinc-100 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-600">Estimated total</span>
                  <span className="text-2xl font-semibold tracking-tight tabular-nums text-zinc-950">
                    {formatINR(estTotal)}
                  </span>
                </div>
                <div className="grid grid-cols-[0.8fr_1.2fr] gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleBook(false)}
                    className="min-h-12 rounded-xl border border-zinc-300 bg-white px-3 py-3 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBook(true)}
                    className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-3 py-3 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
                  >
                    Book Now <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
