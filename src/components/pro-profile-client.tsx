"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  Wrench,
  Award,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { PROS, ProProfile, ServiceItem } from "@/data/catalog";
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

  return (
    <div className={cn("bg-white min-h-screen", cartCount > 0 && "pb-24")}>
      {/* Pro Switcher Strip */}
      <div className="border-b border-zinc-200 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto">
          <span className="font-mono text-[11px] text-zinc-400 uppercase shrink-0 mr-1">
            Specialists:
          </span>
          {PROS.map((p) => (
            <Link
              key={p.id}
              href={`/pros/${p.id}`}
              className={cn(
                "px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap border transition-colors",
                p.id === pro.id
                  ? "bg-zinc-950 text-white border-zinc-950"
                  : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
              )}
            >
              {p.name} · {p.rating}★
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Identity, Telemetry, Kit & Reviews */}
        <div className="lg:col-span-8 space-y-8">
          {/* Header Card */}
          <div className="rounded-xl border border-zinc-200 p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-zinc-950 text-white font-mono text-lg font-bold flex items-center justify-center shrink-0">
                  {pro.initials}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-zinc-400">{pro.badgeId}</span>
                    {pro.backgroundVerified && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-mono text-[11px]">
                        <ShieldCheck className="w-3 h-3" /> POLICE &amp; SKILL VERIFIED
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 mt-1">
                    {pro.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">{pro.role}</p>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-2 font-mono">
                    <MapPin className="w-3.5 h-3.5" /> {pro.city} ({pro.locality})
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="font-mono text-2xl font-semibold text-zinc-950 tabular-nums">
                  {pro.rating} ★
                </div>
                <div className="font-mono text-[11px] text-emerald-600">
                  ~{pro.responseEtaMins}m avg arrival
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{pro.bio}</p>

            {/* Telemetry Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-zinc-200 rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 bg-zinc-50">
              <div className="p-3.5">
                <div className="font-mono text-[10px] text-zinc-400">COMPLETED JOBS</div>
                <div className="font-mono text-base font-semibold tabular-nums text-zinc-950 mt-0.5">
                  {pro.completedJobs.toLocaleString("en-IN")}
                </div>
              </div>
              <div className="p-3.5">
                <div className="font-mono text-[10px] text-zinc-400">ON-TIME ARRIVAL</div>
                <div className="font-mono text-base font-semibold tabular-nums text-emerald-700 mt-0.5">
                  {pro.onTimeRate}%
                </div>
              </div>
              <div className="p-3.5">
                <div className="font-mono text-[10px] text-zinc-400">REPEAT CLIENTS</div>
                <div className="font-mono text-base font-semibold tabular-nums text-zinc-950 mt-0.5">
                  {pro.repeatRate}%
                </div>
              </div>
              <div className="p-3.5">
                <div className="font-mono text-[10px] text-zinc-400">TENURE</div>
                <div className="font-mono text-base font-semibold tabular-nums text-zinc-950 mt-0.5">
                  {pro.experienceYears} yrs
                </div>
              </div>
            </div>
          </div>

          {/* Certifications & Equipment Kit */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-zinc-200 p-5 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-blue-600" /> Certifications
              </div>
              <ul className="space-y-2">
                {pro.certifications.map((cert) => (
                  <li key={cert} className="text-xs text-zinc-800 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-200 p-5 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-zinc-700" /> Standardized Field Kit
              </div>
              <ul className="space-y-2">
                {pro.equipmentKit.map((eq) => (
                  <li key={eq} className="text-xs text-zinc-800 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0" />
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Services Performed */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-zinc-950">
              Services Performed by {pro.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  className="rounded-xl border border-zinc-200 p-4 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="font-mono text-[10px] text-zinc-400">{srv.code}</div>
                    <Link
                      href={`/services/${srv.slug}`}
                      className="text-sm font-semibold text-zinc-950 hover:text-blue-600 mt-0.5 block"
                    >
                      {srv.title}
                    </Link>
                    <p className="text-xs text-zinc-500 mt-1">{srv.subtitle}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-zinc-100">
                    <span className="font-mono text-sm font-semibold tabular-nums">
                      {formatINR(srv.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBookingModalService(srv, pro.id)}
                      className="px-3 py-1.5 rounded-md bg-zinc-950 hover:bg-blue-600 text-white text-xs font-medium transition-colors"
                    >
                      Book with {pro.name.split(" ")[0]}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Reviews */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-zinc-950">
              Verified Service Reviews
            </h2>
            <div className="space-y-3">
              {pro.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-zinc-200 p-4 space-y-2 bg-zinc-50/50"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="font-medium text-zinc-950">
                      {rev.author}{" "}
                      <span className="text-zinc-400 font-normal">· {rev.locality}</span>
                    </div>
                    <div className="font-mono text-[11px] text-zinc-500">
                      {rev.rating}.0 ★ · {rev.date}
                    </div>
                  </div>
                  <div className="font-mono text-[11px] text-blue-600">{rev.serviceName}</div>
                  <p className="text-xs text-zinc-600 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Slot Picker Sidebar */}
        <div className="lg:col-span-4">
          <div className="sticky top-20 rounded-xl border border-zinc-200 bg-white overflow-hidden shadow-xs">
            <div className="px-5 py-4 border-b border-zinc-200 bg-zinc-50">
              <div className="font-mono text-[11px] text-zinc-400 uppercase">
                LIVE AVAILABILITY
              </div>
              <div className="text-sm font-semibold text-zinc-950 mt-0.5">
                Reserve {pro.name}&apos;s Slot
              </div>
            </div>

            <div className="p-5 space-y-5">
              {pro.slots.map((group) => (
                <div key={group.day} className="space-y-2">
                  <div className="text-xs font-semibold text-zinc-800">{group.day}</div>
                  <div className="grid grid-cols-2 gap-2">
                    {group.times.map((t) => {
                      const active = selectedDay === group.day && selectedSlot === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            setSelectedDay(group.day);
                            setSelectedSlot(t);
                          }}
                          className={cn(
                            "px-3 py-2 rounded-md border font-mono text-xs tabular-nums transition-colors",
                            active
                              ? "border-blue-600 bg-blue-600 text-white"
                              : "border-zinc-200 bg-white hover:border-zinc-400 text-zinc-800"
                          )}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="pt-3 border-t border-zinc-200 space-y-3">
                <div className="flex items-center gap-2 text-xs text-zinc-600 font-mono">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  Selected: {selectedDay}, {selectedSlot}
                </div>
                {services[0] && (
                  <button
                    type="button"
                    onClick={() => setBookingModalService(services[0], pro.id)}
                    className="w-full py-2.5 rounded-md bg-zinc-950 hover:bg-blue-600 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    Book {pro.name.split(" ")[0]} Now <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
