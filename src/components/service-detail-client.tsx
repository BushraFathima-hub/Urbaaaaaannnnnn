"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronDown,
  CalendarDays,
  Check,
  Clock,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { ProProfile, ServiceItem, getServiceImage } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { SchedulePicker } from "@/components/schedule-picker";
import { cn, formatINR } from "@/lib/utils";

export function ServiceDetailClient({
  service,
  leadPro,
}: {
  service: ServiceItem;
  leadPro?: ProProfile;
}) {
  const router = useRouter();
  const { addToCart, setCartDrawerOpen, cartCount, selectedDay, selectedSlot } = useBooking();

  const [variantId, setVariantId] = useState(service.variants[0]?.id ?? "");
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const [scheduleExpanded, setScheduleExpanded] = useState(false);

  const activeVariant =
    service.variants.find((v) => v.id === variantId) ?? service.variants[0];
  const chosenAddons = service.addons.filter((a) => addonIds.includes(a.id));
  const unitPrice =
    service.price +
    (activeVariant?.priceDelta ?? 0) +
    chosenAddons.reduce((sum, a) => sum + a.price, 0);
  const totalDuration =
    service.durationMins + (activeVariant?.durationDeltaMins ?? 0);
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;
    if (!hours) return `${minutes} min`;
    return remainder ? `${hours} hr ${remainder} min` : `${hours} ${hours === 1 ? "hr" : "hrs"}`;
  };

  const toggleAddon = (id: string) => {
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleBook = (goCheckout: boolean) => {
    addToCart({
      serviceId: service.id,
      slug: service.slug,
      title: service.title,
      code: service.code,
      variantId: activeVariant.id,
      variantLabel: activeVariant.label,
      addonIds: chosenAddons.map((a) => a.id),
      addonLabels: chosenAddons.map((a) => a.label),
      unitPrice,
      durationMins: totalDuration,
      quantity: 1,
      preferredProId: leadPro?.id,
      preferredProName: leadPro?.name,
    });
    if (goCheckout) {
      router.push("/checkout");
    } else {
      setCartDrawerOpen(true);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="border-b border-zinc-200 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3 text-xs">
          <Link
            href={`/services?category=${service.categorySlug}`}
            className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-950 font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to {service.categoryName}
          </Link>
          <span className="hidden font-mono text-zinc-400 sm:inline">{service.code}</span>
        </div>
      </div>

      {/* Service overview and booking choices stay together for a shorter booking path. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:grid-cols-[minmax(0,1.25fr)_minmax(340px,0.75fr)] lg:gap-10">
          <div id="service-overview" className="min-w-0 space-y-5 md:sticky md:top-20 md:self-start">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
            <Image
              src={getServiceImage(service)}
              alt={service.title}
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600">
              {service.isNew && (
                <span className="rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
                  NEW
                </span>
              )}
              <span className="rounded-full border border-zinc-200 px-2.5 py-1 text-emerald-700">{service.etaLabel}</span>
              <span className="rounded-full border border-zinc-200 px-2.5 py-1">★ {service.rating} · {service.reviewCount.toLocaleString("en-IN")} reviews</span>
              <span className="rounded-full border border-zinc-200 px-2.5 py-1">{formatDuration(service.durationMins)}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950">
              {service.title}
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-zinc-600 leading-relaxed">{service.subtitle}</p>
          </div>

            <nav aria-label="Service page sections" className="flex flex-wrap gap-2 border-t border-zinc-100 pt-4 text-xs font-medium">
              <a href="#service-includes" className="rounded-full bg-zinc-100 px-3 py-2 text-zinc-700 hover:bg-zinc-200">What&apos;s included</a>
              <a href="#booking-details" className="rounded-full bg-zinc-100 px-3 py-2 text-zinc-700 hover:bg-zinc-200">Packages &amp; booking</a>
            </nav>
        </div>

        {/* Clear, compact booking panel */}
        <div id="booking-details" className="min-w-0 scroll-mt-24">
          <div className="overflow-hidden rounded-[24px] border border-zinc-200 bg-white">
            <div className="border-b border-zinc-100 px-5 py-5 sm:px-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">At-home service</p>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight text-zinc-950">Make it yours</h2>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-[11px] text-zinc-500">Starting at</div>
                  <div className="text-xl font-semibold tracking-tight tabular-nums text-zinc-950">{formatINR(service.price)}</div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600">
                <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-600" />{service.warrantyDays}-day warranty</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-zinc-500" />About {formatDuration(totalDuration)}</span>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              {/* Variants */}
              <div className="space-y-3">
                <div>
                  <p className="text-[11px] font-medium text-zinc-500">01</p>
                  <h3 className="mt-0.5 text-sm font-semibold text-zinc-950">Choose your home size</h3>
                </div>
                <div className="grid grid-cols-3 gap-2">
                {service.variants.map((v) => {
                  const vPrice = service.price + v.priceDelta;
                  const active = v.id === activeVariant.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVariantId(v.id)}
                      aria-pressed={active}
                      className={cn(
                        "min-h-[92px] w-full rounded-2xl border p-3 text-left transition-colors",
                        active
                          ? "border-zinc-950 bg-zinc-950 text-white shadow-[0_4px_12px_-8px_rgba(0,0,0,0.45)]"
                          : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400"
                      )}
                    >
                      <span className={cn("block text-[11px] leading-snug", active ? "text-zinc-300" : "text-zinc-500")}>{v.label.replace(" Apartment", "")}</span>
                      <span className="mt-3 block text-sm font-semibold tabular-nums">
                        {formatINR(vPrice)}
                      </span>
                    </button>
                  );
                })}
                </div>
              </div>

              {/* Addons */}
              {service.addons.length > 0 && (
                <div className="space-y-3">
                  <div>
                    <p className="text-[11px] font-medium text-zinc-500">02 · OPTIONAL</p>
                    <h3 className="mt-0.5 text-sm font-semibold text-zinc-950">Add an extra</h3>
                  </div>
                  <div className="divide-y divide-zinc-100">
                  {service.addons.map((addon) => {
                    const checked = addonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        aria-pressed={checked}
                        className={cn(
                          "flex min-h-[68px] w-full items-center justify-between gap-3 border-b border-zinc-100 py-3 text-left transition-colors last:border-b-0",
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
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          <div>
                            <div className="font-medium text-zinc-950">{addon.label}</div>
                            <div className="text-[11px] text-zinc-500 mt-0.5">{addon.note}</div>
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

              {/* Compact schedule selector expands only when the customer wants to edit it. */}
              <div className="space-y-3 border-t border-zinc-100 pt-5">
                <div>
                  <p className="text-[11px] font-medium text-zinc-500">03</p>
                  <h3 className="mt-0.5 text-sm font-semibold text-zinc-950">Choose a visit time</h3>
                </div>
                <button
                  type="button"
                  aria-expanded={scheduleExpanded}
                  aria-controls="booking-schedule"
                  onClick={() => setScheduleExpanded((expanded) => !expanded)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border border-zinc-200 px-4 py-3 text-left transition-colors hover:border-zinc-400"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <CalendarDays className="h-5 w-5 shrink-0 text-zinc-500" />
                    <span className="min-w-0">
                      <span className="block text-[11px] text-zinc-500">Your arrival window</span>
                      <span className="mt-0.5 block truncate text-sm font-semibold text-zinc-950">{selectedDay} · {selectedSlot}</span>
                    </span>
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-blue-600">{scheduleExpanded ? "Done" : "Change"}</span>
                </button>
                {scheduleExpanded && (
                  <div id="booking-schedule" className="rounded-2xl bg-zinc-50 p-3 sm:p-4">
                    <SchedulePicker compact />
                  </div>
                )}
              </div>

              {/* Summary */}
              <div className="space-y-4 border-t border-zinc-100 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-600">Estimated total</span>
                  <span className="text-2xl font-semibold tracking-tight tabular-nums text-zinc-950">
                    {formatINR(unitPrice)}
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
                    className="min-h-12 rounded-xl bg-zinc-950 px-3 py-3 text-xs font-semibold text-white transition-colors hover:bg-blue-600 inline-flex items-center justify-center gap-1.5"
                  >
                    Book Now <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Helpful details are grouped below the primary booking path. */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] lg:gap-10">
        <section id="service-includes" className="scroll-mt-24 border-y border-zinc-200 py-8 sm:py-10">
          <div className="grid gap-6 lg:grid-cols-[minmax(200px,0.7fr)_minmax(0,1.3fr)] lg:gap-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Included in your booking</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950">What&apos;s included</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-600">A clear look at the work your professional will take care of during this visit.</p>
            </div>
            <ol className="divide-y divide-zinc-200">
              {service.checklist.map((step, index) => (
                <li key={step} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-4 first:pt-0 last:pb-0 sm:gap-4">
                  <span className="pt-0.5 text-xs font-medium tabular-nums text-zinc-400">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-sm leading-relaxed text-zinc-800">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <details className="group mt-8 border-t border-zinc-200 pt-5">
            <summary className="cursor-pointer list-none text-sm font-semibold text-zinc-800 marker:hidden">
              More service details <ChevronDown className="float-right h-4 w-4 text-zinc-400 transition-transform group-open:rotate-180" />
            </summary>
            <div className="mt-4 space-y-4">
              <p className="text-sm leading-relaxed text-zinc-600">{service.description}</p>
              {service.excluded.length > 0 && (
                <div className="rounded-xl bg-zinc-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-900"><AlertCircle className="h-4 w-4 text-zinc-500" />Please note</div>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-zinc-600">
                    {service.excluded.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}
              {service.rateCard.length > 0 && (
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-zinc-900">Additional service prices</h3>
                  <div className="divide-y divide-zinc-100 rounded-xl border border-zinc-200 px-3">
                    {service.rateCard.map((row) => (
                      <div key={row.item} className="flex items-start justify-between gap-4 py-3 text-sm">
                        <span className="text-zinc-600">{row.item}</span>
                        <span className="shrink-0 font-semibold tabular-nums text-zinc-950">{row.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </details>
        </section>

        {leadPro && (
          <aside className="border-t border-zinc-200 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Your professional</p>
            <Link href={`/pros/${leadPro.id}`} className="mt-4 flex items-center justify-between gap-4 rounded-2xl transition-colors hover:bg-zinc-50 lg:-ml-3 lg:p-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-xs font-semibold text-white">{leadPro.initials}</div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-zinc-950">{leadPro.name}</div>
                  <div className="mt-0.5 text-xs text-zinc-500">{leadPro.rating} ★ · Verified specialist</div>
                  <div className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500">{leadPro.role}</div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400" />
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-zinc-500">Trained and background verified for a thoughtful in-home service.</p>
          </aside>
        )}
      </div>
      </div>
      {cartCount === 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200 bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] shadow-[0_-8px_24px_-20px_rgba(0,0,0,0.35)] backdrop-blur md:hidden">
          <button
            type="button"
            onClick={() => document.getElementById("booking-details")?.scrollIntoView({ behavior: "smooth", block: "start" })}
            className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl bg-zinc-950 px-4 py-2.5 text-left text-white"
            aria-label={`Choose a package for ${service.title}, starting at ${formatINR(service.price)}`}
          >
            <span className="min-w-0">
              <span className="block text-[10px] text-zinc-300">From {formatINR(service.price)}</span>
              <span className="block truncate text-xs font-semibold">Choose package &amp; time</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 text-xs font-semibold">Book <ArrowRight className="h-4 w-4" /></span>
          </button>
        </div>
      )}
    </div>
  );
}
