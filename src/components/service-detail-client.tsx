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
import { ProProfile, ServiceItem, SERVICES, getProPortrait, getServiceImage } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { SchedulePicker } from "@/components/schedule-picker";
import { FaqAccordionSection } from "@/components/faq-accordion-section";
import { cn, formatINR } from "@/lib/utils";

export function ServiceDetailClient({
  service,
  leadPro,
}: {
  service: ServiceItem;
  leadPro?: ProProfile;
}) {
  const router = useRouter();
  const { addToCart, setCartDrawerOpen, selectedDay, selectedSlot } = useBooking();

  const [variantId, setVariantId] = useState(service.variants[0]?.id ?? "");
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const [scheduleExpanded, setScheduleExpanded] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const relatedServices = SERVICES.filter((item) => item.categorySlug === service.categorySlug && item.id !== service.id).slice(0, 3);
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
  const serviceFaqs = [
    { q: `What is included with ${service.title.toLowerCase()}?`, a: service.checklist.slice(0, 3).join(" ") || service.description },
    { q: "How long does this service take?", a: `Most visits take about ${formatDuration(totalDuration)}. Your professional will confirm the scope before beginning.` },
    { q: "What if I need to change my booking?", a: "You can review your booking and request a schedule change from the bookings page, subject to available time slots." },
    { q: "Is the service covered by a warranty?", a: `This booking includes a ${service.warrantyDays}-day service warranty. If there is an issue, contact support from your booking details.` },
  ];

  const isHardwareModel =
    service.id === "srv-native-ro" ||
    service.variants.some((v) => /native\s*m\d/i.test(v.label));
  const isHomeSize = service.variants.some((v) =>
    /\b(\d+\s*bhk|apartment|studio|villa|1\s*room|home)\b/i.test(v.label)
  );
  const variantStepTitle = isHardwareModel
    ? "Choose your model"
    : isHomeSize
      ? "Choose your home size"
      : "Choose your option";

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-28 sm:py-8 sm:pb-8">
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
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                    {service.categorySlug === "native" ? "Native smart hardware" : "At-home service"}
                  </p>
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
              <div className="mt-5" aria-label="Booking progress">
                <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Booking steps</span><span>1 of 3 · Choose, schedule, book</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <span className="h-1 rounded-full bg-zinc-950" />
                  <span className={cn("h-1 rounded-full", scheduleExpanded ? "bg-zinc-950" : "bg-zinc-200")} />
                  <span className="h-1 rounded-full bg-zinc-200" />
                </div>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              {/* Variants */}
              <div className="space-y-3">
                <div>
                  <p className="text-[11px] font-medium text-zinc-500">01</p>
                  <h3 className="mt-0.5 text-sm font-semibold text-zinc-950">{variantStepTitle}</h3>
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

      {/* Helpful details grouped into clean cards matching the site theme */}
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(290px,0.75fr)] lg:gap-8">
        <section
          id="service-includes"
          className="scroll-mt-24 rounded-[24px] border border-[#e6e2da] bg-white p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#ece7de] pb-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                Included in your booking
              </p>
              <h2 className="mt-1.5 font-sans text-2xl font-semibold tracking-tight text-zinc-950">
                What&apos;s included
              </h2>
              <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-zinc-600">
                A clear look at the work your professional will take care of during this visit.
              </p>
            </div>
            <span className="rounded-full bg-[#faf8f4] border border-[#e6e2da] px-3 py-1 text-xs font-semibold text-zinc-700">
              {service.checklist.length} steps · {formatDuration(totalDuration)}
            </span>
          </div>

          <ol className="mt-5 grid gap-2.5">
            {service.checklist.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3.5 rounded-2xl border border-[#ece7de] bg-[#faf8f4] px-4 py-3.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-[11px] font-semibold tabular-nums text-white mt-0.5">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-relaxed text-zinc-800">{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-6 border-t border-[#ece7de] pt-5">
            <button
              type="button"
              aria-expanded={detailsOpen}
              onClick={() => setDetailsOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-zinc-900 hover:text-blue-600 transition-colors"
            >
              <span>More service details &amp; rate card</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-zinc-500 transition-transform duration-200",
                  detailsOpen && "rotate-180"
                )}
              />
            </button>

            <div
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300",
                detailsOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden space-y-4">
                <p className="text-sm leading-relaxed text-zinc-600">{service.description}</p>
                {service.excluded.length > 0 && (
                  <div className="rounded-2xl border border-[#ece7de] bg-[#faf8f4] p-4">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      <AlertCircle className="h-4 w-4 text-zinc-500" />
                      Please note
                    </div>
                    <ul className="space-y-1.5 text-sm leading-relaxed text-zinc-600">
                      {service.excluded.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {service.rateCard.length > 0 && (
                  <div>
                    <h3 className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Additional service prices
                    </h3>
                    <div className="divide-y divide-[#ece7de] rounded-2xl border border-[#e6e2da] bg-white px-4">
                      {service.rateCard.map((row) => (
                        <div
                          key={row.item}
                          className="flex items-start justify-between gap-4 py-3 text-sm"
                        >
                          <span className="text-zinc-600">{row.item}</span>
                          <span className="shrink-0 font-semibold tabular-nums text-zinc-950">
                            {row.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {leadPro && (
          <aside className="rounded-[24px] border border-[#e6e2da] bg-[#faf8f4] p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                Your specialist
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                <ShieldCheck className="h-3 w-3" /> Verified Pro
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              <img
                src={getProPortrait(leadPro.id)}
                alt={leadPro.name}
                referrerPolicy="no-referrer"
                className="h-12 w-12 shrink-0 rounded-2xl border border-[#e6e2da] object-cover object-[center_25%]"
              />
              <div className="min-w-0">
                <div className="truncate font-sans text-base font-semibold text-zinc-950">
                  {leadPro.name}
                </div>
                <div className="mt-0.5 text-xs text-zinc-600 line-clamp-1">
                  {leadPro.role}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-[#e6e2da] bg-white px-3 py-2.5">
                <div className="text-[10px] text-zinc-500">Rating</div>
                <div className="mt-0.5 text-sm font-semibold tabular-nums text-zinc-950">
                  {leadPro.rating} ★
                </div>
              </div>
              <div className="rounded-xl border border-[#e6e2da] bg-white px-3 py-2.5">
                <div className="text-[10px] text-zinc-500">On-time</div>
                <div className="mt-0.5 text-sm font-semibold tabular-nums text-emerald-700">
                  {leadPro.onTimeRate}%
                </div>
              </div>
              <div className="rounded-xl border border-[#e6e2da] bg-white px-3 py-2.5">
                <div className="text-[10px] text-zinc-500">Jobs</div>
                <div className="mt-0.5 text-sm font-semibold tabular-nums text-zinc-950">
                  {leadPro.completedJobs.toLocaleString("en-IN")}
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-zinc-600">
              Trained and background verified for a thoughtful in-home service.
            </p>

            <Link
              href={`/pros/${leadPro.id}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
            >
              View specialist profile <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </aside>
        )}
      </div>
      {relatedServices.length > 0 && <section className="mt-10" aria-labelledby="related-services-title">
        <h2 id="related-services-title" className="font-sans text-2xl font-semibold tracking-tight text-zinc-950">More in {service.categoryName}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">{relatedServices.map((item) => <Link key={item.id} href={`/services/${item.slug}`} className="group flex items-center gap-3 rounded-2xl border border-zinc-200 p-3 transition hover:border-zinc-400 active:scale-[0.99]">
          <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-zinc-100"><Image src={getServiceImage(item)} alt={item.title} fill sizes="64px" className="object-cover" /></span>
          <span className="min-w-0"><span className="block line-clamp-2 text-sm font-semibold text-zinc-900">{item.title}</span><span className="mt-1 block text-xs text-zinc-500">From {formatINR(item.price)} · {item.etaLabel}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5" />
        </Link>)}</div>
      </section>}
      </div>
      <FaqAccordionSection
        id="service-faq-stage"
        title={`Questions about ${service.title}`}
        subtitle="Clear answers before your professional arrives."
        eyebrow={service.categoryName}
        overview={service.subtitle}
        trustLabel={`${service.warrantyDays}-day warranty · ₹${service.damageCover.toLocaleString("en-IN")} damage cover`}
        ctaHref={`/services?category=${service.categorySlug}`}
        ctaLabel={`More in ${service.categoryName}`}
        faqs={serviceFaqs}
      />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200 bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] shadow-[0_-8px_24px_-20px_rgba(0,0,0,0.35)] backdrop-blur md:hidden">
          <button
            type="button"
            onClick={() => handleBook(true)}
            className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl bg-zinc-950 px-4 py-2.5 text-left text-white transition-transform active:scale-[0.99]"
            aria-label={`Book ${service.title} for ${formatINR(unitPrice)}`}
          >
            <span className="min-w-0">
              <span className="block truncate text-[10px] text-zinc-300">{service.title}</span>
              <span className="block truncate text-sm font-semibold">{formatINR(unitPrice)} · {selectedDay}, {selectedSlot}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 text-xs font-semibold">Book now <ArrowRight className="h-4 w-4" /></span>
          </button>
        </div>
    </div>
  );
}
