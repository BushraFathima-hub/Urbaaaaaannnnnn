"use client";

import React, { useEffect, useState } from "react";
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
import { getTodayISO, useBooking } from "@/context/booking-context";
import { SchedulePicker } from "@/components/schedule-picker";
import { cn, formatINR } from "@/lib/utils";

const RESCHEDULE_OPTIONS = [
  { day: "Today", time: "6:00 PM" },
  { day: "Tomorrow", time: "9:30 AM" },
  { day: "Tomorrow", time: "3:00 PM" },
];

export default function BookingsPage() {
  const { orders, addOrder, clearOrders, rescheduleOrder, currentCity, showToast } =
    useBooking();
  const [rescheduleOpenId, setRescheduleOpenId] = useState<string | null>(null);
  const [warrantyClaimedIds, setWarrantyClaimedIds] = useState<
    Record<string, boolean>
  >({});

  const [draftISO, setDraftISO] = useState<string>("");
  const [draftDay, setDraftDay] = useState<string>("Today");
  const [draftTime, setDraftTime] = useState<string>("4:30 PM");

  useEffect(() => {
    setDraftISO(getTodayISO());
  }, []);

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
    <div className="min-h-screen bg-[#faf8f4] py-8 sm:py-12 pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              My bookings &amp; warranty
            </p>
            <h1 className="mt-1.5 font-sans text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#e6e2da] bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-950"
              >
                Clear history
              </button>
            )}
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
            >
              Book New Service <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-[24px] border border-[#e6e2da] bg-white p-8 sm:p-12 text-center space-y-5">
            <div className="space-y-2">
              <h2 className="font-sans text-xl font-semibold text-zinc-950">
                No active bookings yet
              </h2>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-zinc-500">
                When you confirm a service in Checkout, your start-job OTP, reschedule calendar, and 30-day warranty claim appear here.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={loadSampleBooking}
                className="rounded-xl border border-[#dcd6ca] bg-[#faf8f4] px-4 py-2.5 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-950"
              >
                Load Sample Active Booking
              </button>
              <Link
                href="/services"
                className="rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
              >
                Browse Services
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => {
              const claimed = Boolean(warrantyClaimedIds[order.orderId]);
              const isRescheduling = rescheduleOpenId === order.orderId;
              return (
                <article
                  key={order.orderId}
                  className="overflow-hidden rounded-[24px] border border-[#e6e2da] bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-950 px-6 py-4 text-white">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                      <div>
                        <div className="text-sm font-semibold">{order.orderId}</div>
                        <div className="text-xs text-zinc-400">
                          Booked {order.createdAt} · {order.paymentMethod}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] uppercase tracking-wider text-zinc-400">
                        Start-job OTP
                      </div>
                      <div className="font-mono text-lg font-bold tracking-widest text-emerald-400">
                        {order.otp}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-5">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="flex items-start gap-3 rounded-2xl border border-[#ece7de] bg-[#faf8f4] p-3.5">
                        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <div>
                          <div className="text-sm font-semibold text-zinc-950">
                            {order.slotDay}, {order.slotTime}
                          </div>
                          <div className="text-xs text-zinc-500">
                            Confirmed arrival window
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 rounded-2xl border border-[#ece7de] bg-[#faf8f4] p-3.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                        <div>
                          <div className="text-sm font-semibold text-zinc-950">
                            {order.city}
                          </div>
                          <div className="text-xs text-zinc-500">
                            {order.address}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-[#ece7de] pt-4">
                      {order.items.map((item) => (
                        <div
                          key={item.uid}
                          className="flex items-center justify-between gap-4 text-sm"
                        >
                          <div>
                            <span className="font-semibold text-zinc-950">
                              {item.quantity}× {item.title}
                            </span>
                            <span className="ml-1.5 text-xs text-zinc-500">
                              ({item.variantLabel})
                            </span>
                          </div>
                          <span className="font-semibold tabular-nums text-zinc-950">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                      <div className="flex justify-between border-t border-[#ece7de] pt-3 text-sm font-semibold text-zinc-950">
                        <span>Total Paid (incl. GST)</span>
                        <span className="tabular-nums">
                          {formatINR(order.totalPaid)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          if (isRescheduling) {
                            setRescheduleOpenId(null);
                          } else {
                            setDraftISO(getTodayISO());
                            setDraftDay(order.slotDay);
                            setDraftTime(order.slotTime);
                            setRescheduleOpenId(order.orderId);
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#dcd6ca] bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-950"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        {isRescheduling ? "Close Reschedule" : "Reschedule Slot"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setWarrantyClaimedIds((prev) => ({
                            ...prev,
                            [order.orderId]: true,
                          }));
                          showToast(
                            `Free warranty re-visit queued for ${order.orderId}`
                          );
                        }}
                        disabled={claimed}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors",
                          claimed
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-[#dcd6ca] bg-white text-zinc-800 hover:border-zinc-950"
                        )}
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                        {claimed
                          ? "Warranty Re-visit Queued ✓"
                          : "Claim 30-Day Re-visit"}
                      </button>
                    </div>

                    {isRescheduling && (
                      <div className="space-y-4 rounded-2xl border border-[#e6e2da] bg-[#faf8f4] p-4 sm:p-5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="mr-1 text-xs font-medium text-zinc-500">
                            Quick slots:
                          </span>
                          {RESCHEDULE_OPTIONS.map((opt) => (
                            <button
                              key={`${opt.day}-${opt.time}`}
                              type="button"
                              onClick={() => {
                                rescheduleOrder(
                                  order.orderId,
                                  opt.day,
                                  opt.time
                                );
                                setRescheduleOpenId(null);
                              }}
                              className="rounded-full border border-[#dcd6ca] bg-white px-3 py-1 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-950"
                            >
                              {opt.day}, {opt.time}
                            </button>
                          ))}
                        </div>

                        <div className="space-y-3 border-t border-[#e6e2da] pt-3">
                          <SchedulePicker
                            compact
                            controlledDateISO={draftISO}
                            controlledTime={draftTime}
                            onControlledChange={(iso, friendlyDay, time) => {
                              setDraftISO(iso);
                              setDraftDay(friendlyDay);
                              setDraftTime(time);
                            }}
                          />
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                rescheduleOrder(
                                  order.orderId,
                                  draftDay,
                                  draftTime
                                );
                                setRescheduleOpenId(null);
                              }}
                              className="rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
                            >
                              Confirm New Slot ({draftDay}, {draftTime})
                            </button>
                          </div>
                        </div>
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
