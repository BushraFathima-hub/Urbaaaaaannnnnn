"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Star,
  Wrench,
} from "lucide-react";
import {
  PROS,
  ProProfile,
  ServiceItem,
  getProPortrait,
  getServiceImage,
} from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { cn, formatINR } from "@/lib/utils";

export function ProProfileClient({
  pro,
  services,
}: {
  pro: ProProfile;
  services: ServiceItem[];
}) {
  const {
    selectedDay,
    setSelectedDay,
    selectedSlot,
    setSelectedSlot,
    setBookingModalService,
    cartCount,
  } = useBooking();

  const firstName = pro.name.split(" ")[0];
  const portraitSrc = getProPortrait(pro.id);

  return (
    <div className={cn("min-h-screen bg-[#faf8f4]", cartCount > 0 ? "pb-24" : "pb-14")}>
      {/* Top Specialist Switcher Bar */}
      <div className="border-b border-[#e6e2da] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link
            href="/#experts-stage"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All specialists
          </Link>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {PROS.map((p) => {
              const active = p.id === pro.id;
              return (
                <Link
                  key={p.id}
                  href={`/pros/${p.id}`}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors",
                    active
                      ? "border-zinc-950 bg-zinc-950 text-white"
                      : "border-[#e6e2da] bg-[#faf8f4] text-zinc-700 hover:border-zinc-400"
                  )}
                >
                  <img
                    src={getProPortrait(p.id)}
                    alt=""
                    width={20}
                    height={20}
                    referrerPolicy="no-referrer"
                    className="h-5 w-5 rounded-full object-cover"
                  />
                  <span>{p.name}</span>
                  <span className={active ? "text-amber-300" : "text-zinc-500"}>
                    {p.rating} ★
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.75fr)] lg:py-10">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Editorial Profile Card */}
          <section className="overflow-hidden rounded-[24px] border border-[#e6e2da] bg-white">
            <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-[168px_minmax(0,1fr)] sm:p-8">
              <div className="relative aspect-[4/5] w-36 overflow-hidden rounded-2xl border border-[#e6e2da] bg-zinc-100 sm:w-full">
                <img
                  src={portraitSrc}
                  alt={pro.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[center_25%]"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full ios-glass border border-white/80 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-900">
                  ~{pro.responseEtaMins}m ETA
                </span>
              </div>

              <div className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#faf8f4] border border-[#e6e2da] px-2.5 py-0.5 text-[11px] font-semibold text-zinc-600">
                      {pro.badgeId}
                    </span>
                    {pro.backgroundVerified && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        <ShieldCheck className="h-3.5 w-3.5" /> Police &amp; Skill Verified
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                    <h1 className="font-serif text-3xl tracking-tight text-zinc-950 sm:text-4xl">
                      {pro.name}
                    </h1>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200/70 px-3 py-1 text-xs font-semibold text-zinc-900">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {pro.rating} / 5
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-zinc-600">{pro.role}</p>

                  <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-zinc-500">
                    <MapPin className="h-3.5 w-3.5 text-blue-600" />
                    <span>
                      {pro.locality}, {pro.city}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                    {pro.bio}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {pro.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full border border-[#e6e2da] bg-[#faf8f4] px-3 py-1 text-xs font-medium text-zinc-700"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 4 Clean Performance Metrics */}
            <div className="grid grid-cols-2 divide-y sm:grid-cols-4 sm:divide-y-0 sm:divide-x divide-[#ece7de] border-t border-[#ece7de] bg-[#faf8f4]">
              <div className="px-5 py-4">
                <div className="text-[11px] font-medium text-zinc-500">Completed jobs</div>
                <div className="mt-1 text-lg font-semibold tabular-nums text-zinc-950">
                  {pro.completedJobs.toLocaleString("en-IN")}
                </div>
              </div>
              <div className="px-5 py-4">
                <div className="text-[11px] font-medium text-zinc-500">On-time arrival</div>
                <div className="mt-1 text-lg font-semibold tabular-nums text-emerald-700">
                  {pro.onTimeRate}%
                </div>
              </div>
              <div className="px-5 py-4">
                <div className="text-[11px] font-medium text-zinc-500">Repeat clients</div>
                <div className="mt-1 text-lg font-semibold tabular-nums text-zinc-950">
                  {pro.repeatRate}%
                </div>
              </div>
              <div className="px-5 py-4">
                <div className="text-[11px] font-medium text-zinc-500">Experience</div>
                <div className="mt-1 text-lg font-semibold tabular-nums text-zinc-950">
                  {pro.experienceYears} yrs
                </div>
              </div>
            </div>
          </section>

          {/* Certifications & Standardized Field Kit */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <section className="rounded-[24px] border border-[#e6e2da] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Award className="h-4 w-4" />
                </span>
                <h2 className="font-sans text-base font-semibold text-zinc-950">
                  Certifications
                </h2>
              </div>
              <ul className="space-y-2">
                {pro.certifications.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-center gap-2.5 rounded-xl border border-[#ece7de] bg-[#faf8f4] px-3.5 py-2.5 text-xs sm:text-sm text-zinc-800"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-[24px] border border-[#e6e2da] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800">
                  <Wrench className="h-4 w-4" />
                </span>
                <h2 className="font-sans text-base font-semibold text-zinc-950">
                  Standardized field kit
                </h2>
              </div>
              <ul className="space-y-2">
                {pro.equipmentKit.map((eq) => (
                  <li
                    key={eq}
                    className="flex items-center gap-2.5 rounded-xl border border-[#ece7de] bg-[#faf8f4] px-3.5 py-2.5 text-xs sm:text-sm text-zinc-800"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-900" />
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Services Performed */}
          <section className="rounded-[24px] border border-[#e6e2da] bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-sans text-xl font-semibold tracking-tight text-zinc-950">
                Services performed by {pro.name}
              </h2>
              <span className="text-xs font-medium text-zinc-500">
                {services.length} verified services
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {services.map((srv) => (
                <article
                  key={srv.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e6e2da] bg-[#faf8f4] transition-colors hover:border-zinc-400"
                >
                  <div>
                    <Link
                      href={`/services/${srv.slug}`}
                      className="relative block aspect-[16/10] overflow-hidden border-b border-[#e6e2da] bg-zinc-100"
                    >
                      <Image
                        src={getServiceImage(srv)}
                        alt={srv.title}
                        fill
                        sizes="(min-width: 640px) 30vw, 100vw"
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                        {srv.etaLabel}
                      </p>
                      <Link
                        href={`/services/${srv.slug}`}
                        className="mt-1 block font-serif text-lg text-zinc-950 hover:text-blue-600 transition-colors"
                      >
                        {srv.title}
                      </Link>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                        {srv.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#e6e2da] bg-white px-4 py-3">
                    <span className="text-base font-semibold tabular-nums text-zinc-950">
                      {formatINR(srv.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBookingModalService(srv, pro.id)}
                      className="rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
                    >
                      Book with {firstName}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Verified Customer Reviews */}
          <section className="rounded-[24px] border border-[#e6e2da] bg-white p-6 space-y-4">
            <h2 className="font-sans text-xl font-semibold tracking-tight text-zinc-950">
              Verified customer reviews
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {pro.reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#ece7de] bg-[#faf8f4] p-4 space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-[11px] font-semibold text-white">
                          {rev.author
                            .split(" ")
                            .map((part) => part[0])
                            .join("")}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-zinc-950">
                            {rev.author}
                          </div>
                          <div className="truncate text-[11px] text-zinc-500">
                            {rev.locality} · {rev.date}
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-zinc-900">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {rev.rating}.0
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                      “{rev.comment}”
                    </p>
                  </div>
                  <span className="inline-block w-fit rounded-full border border-[#e6e2da] bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-600">
                    {rev.serviceName}
                  </span>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sticky Availability & Booking Card */}
        <aside className="overflow-hidden rounded-[24px] border border-[#e6e2da] bg-white lg:sticky lg:top-24">
          <div className="border-b border-[#ece7de] px-6 py-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
              Live availability
            </p>
            <h2 className="mt-1 font-sans text-lg font-semibold text-zinc-950">
              Reserve {firstName}&apos;s slot
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Average arrival in ~{pro.responseEtaMins} mins · {pro.locality}
            </p>
          </div>

          <div className="p-6 space-y-5">
            {pro.slots.map((group) => (
              <div key={group.day} className="space-y-2.5">
                <div className="text-xs font-semibold text-zinc-800">{group.day}</div>
                <div className="grid grid-cols-2 gap-2">
                  {group.times.map((t) => {
                    const active = selectedDay === group.day && selectedSlot === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelectedDay(group.day);
                          setSelectedSlot(t);
                        }}
                        className={cn(
                          "rounded-xl border px-3 py-2.5 text-xs font-semibold tabular-nums transition-colors",
                          active
                            ? "border-zinc-950 bg-zinc-950 text-white shadow-[0_4px_12px_-8px_rgba(0,0,0,0.45)]"
                            : "border-[#e6e2da] bg-[#faf8f4] text-zinc-800 hover:border-zinc-400"
                        )}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="rounded-2xl border border-[#ece7de] bg-[#faf8f4] p-3.5 flex items-center gap-3">
              <CalendarDays className="h-4 w-4 shrink-0 text-blue-600" />
              <div className="min-w-0 text-xs">
                <span className="block text-zinc-500">Selected arrival window</span>
                <span className="font-semibold text-zinc-950">
                  {selectedDay} · {selectedSlot}
                </span>
              </div>
            </div>

            {services[0] && (
              <button
                type="button"
                onClick={() => setBookingModalService(services[0], pro.id)}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
              >
                Book {firstName} Now <ArrowRight className="h-4 w-4" />
              </button>
            )}

            <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-500">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>30-day warranty · ₹10,000 damage cover</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
