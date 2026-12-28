"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { SERVICES } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { cn, formatINR } from "@/lib/utils";

const RESCHEDULE_OPTIONS = [
  { day: "Today", time: "6:00 PM" },
  { day: "Tomorrow", time: "9:30 AM" },
  { day: "Tomorrow", time: "3:00 PM" },
];

export default function BookingsPage() {
  const {
    orders,
    addOrder,
    clearOrders,
    rescheduleOrder,
    currentCity,
    showToast,
  } = useBooking();
  const [rescheduleOpenId, setRescheduleOpenId] = useState<string | null>(null);
  const [warrantyClaimedIds, setWarrantyClaimedIds] = useState<
    Record<string, boolean>
  >({});

  const loadSampleBooking = () => {
    const sample = SERVICES[0];
    const safetyFee = 49;
    const sampleTotal = Math.round((sample.price + safetyFee) * 1.18);
    addOrder({
      orderId: `UC-ORD-${Math.floor(10000 + Math.random() * 89999)}`,
      otp: "4829",
      createdAt: "Just now",
      city: currentCity.city,
      locality: currentCity.locality,
      address: `Apt 402, Meridian Residency, ${currentCity.locality}`,
      slotDay: "Today",
      slotTime: "4:30 PM",
      paymentMethod: "UPI Instant",
      totalPaid: sampleTotal,
      items: [
        {
          uid: `${sample.id}__demo`,
          serviceId: sample.id,
          slug: sample.slug,
          title: sample.title,
          code: sample.code,
          variantId: sample.variants[0].id,
          variantLabel: sample.variants[0].label,
          addonIds: [],
          addonLabels: [],
          unitPrice: sample.price,
          durationMins: sample.durationMins,
          quantity: 1,
          preferredProId: sample.leadProId,
          preferredProName: "Rajesh Nair",
        },
      ],
    });
    showToast("Sample active booking created");
  };

  return (
    <div className="min-h-screen bg-[#faf8f4] py-8 sm:py-12 pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              My bookings &amp; warranty
            </p>
            <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl text-zinc-950">
              Active &amp; past home visits
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {orders.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearOrders();
                  showToast("Booking history cleared");
                }}
                className="rounded-xl border border-[#e6e2da] bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-700 hover:border-zinc-900"
              >
                Clear history
              </button>
            )}
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-600"
            >
              Book New Service <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-[#e6e2da] bg-white p-10 text-center space-y-4">
            <h2 className="font-serif text-2xl text-zinc-950">
              No active bookings yet
            </h2>
            <p className="text-sm text-zinc-600">
              Book a home service or load a sample visit to preview Start-Job OTP,
              rescheduling, and 30-day warranty claims.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={loadSampleBooking}
                className="rounded-xl border border-[#e6e2da] bg-[#faf8f4] px-4 py-2.5 text-xs font-semibold text-zinc-900 hover:border-zinc-950"
              >
                Load Sample Active Booking
              </button>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-600"
              >
                Browse Services <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => {
              const claimed = Boolean(warrantyClaimedIds[order.orderId]);
              const rescheduleOpen = rescheduleOpenId === order.orderId;
              return (
                <article
                  key={order.orderId}
                  className="overflow-hidden rounded-2xl border border-[#e6e2da] bg-white"
                >
                  <div className="bg-zinc-950 px-5 py-4 text-white flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                      <div>
                        <div className="font-mono text-sm font-semibold">
                          {order.orderId}
                        </div>
                        <div className="text-xs text-zinc-400">
                          Booked {order.createdAt} · {order.paymentMethod}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                        Start-Job OTP
                      </div>
                      <div className="font-mono text-xl font-bold text-emerald-400 tabular-nums">
                        {order.otp}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="flex items-start gap-2.5 rounded-xl bg-[#faf8f4] border border-[#eee8df] p-3.5">
                        <CalendarDays className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-semibold text-zinc-950">
                            {order.slotDay}, {order.slotTime}
                          </div>
                          <div className="text-[11px] text-zinc-500">
                            Confirmed arrival window
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5 rounded-xl bg-[#faf8f4] border border-[#eee8df] p-3.5">
                        <MapPin className="h-4 w-4 text-zinc-700 mt-0.5 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-zinc-950">
                            {order.city}
                          </div>
                          <div className="text-[11px] text-zinc-500 truncate">
                            {order.address}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="divide-y divide-[#eee8df] border-y border-[#eee8df]">
                      {order.items.map((item) => (
                        <div
                          key={item.uid}
                          className="py-3 flex justify-between gap-3 text-sm"
                        >
                          <div>
                            <span className="font-semibold text-zinc-950">
                              {item.quantity}× {item.title}
                            </span>{" "}
                            <span className="text-xs text-zinc-500">
                              ({item.variantLabel})
                            </span>
                          </div>
                          <span className="font-semibold tabular-nums">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                      <div className="py-3 flex justify-between text-sm font-semibold text-zinc-950">
                        <span>Total Paid (incl. GST)</span>
                        <span className="tabular-nums">
                          {formatINR(order.totalPaid)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setRescheduleOpenId(rescheduleOpen ? null : order.orderId)
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#e6e2da] px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:border-zinc-950"
                      >
                        <RefreshCw className="h-3.5 w-3.5" /> Reschedule Slot
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setWarrantyClaimedIds((prev) => ({
                            ...prev,
                            [order.orderId]: true,
                          }));
                          showToast("30-day warranty re-visit request logged");
                        }}
                        disabled={claimed}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold",
                          claimed
                            ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                            : "border-[#e6e2da] text-zinc-800 hover:border-zinc-950"
                        )}
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                        {claimed
                          ? "Warranty Re-visit Requested"
                          : "Claim 30-Day Re-visit"}
                      </button>
                    </div>

                    {rescheduleOpen && (
                      <div className="flex flex-wrap gap-2 rounded-xl bg-[#faf8f4] border border-[#eee8df] p-3">
                        {RESCHEDULE_OPTIONS.map((opt) => (
                          <button
                            key={`${opt.day}-${opt.time}`}
                            type="button"
                            onClick={() => {
                              rescheduleOrder(order.orderId, opt.day, opt.time);
                              setRescheduleOpenId(null);
                              showToast(
                                `Rescheduled to ${opt.day}, ${opt.time}`
                              );
                            }}
                            className="rounded-lg border border-[#e6e2da] bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-950 hover:text-white"
                          >
                            {opt.day}, {opt.time}
                          </button>
                        ))}
                      </div>
                    )}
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
