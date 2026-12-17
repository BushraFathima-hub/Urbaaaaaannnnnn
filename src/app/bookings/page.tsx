"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { SchedulePicker } from "@/components/schedule-picker";
import { formatINR } from "@/lib/utils";

const RESCHEDULE_OPTIONS = [
  { day: "Today", time: "6:00 PM" },
  { day: "Tomorrow", time: "9:30 AM" },
  { day: "Tomorrow", time: "3:00 PM" },
];

function getTodayISO(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export default function BookingsPage() {
  const { orders, addOrder, rescheduleOrder, currentCity, showToast } = useBooking();
  const [rescheduleOpenId, setRescheduleOpenId] = useState<string | null>(null);
  const [warrantyClaimedIds, setWarrantyClaimedIds] = useState<Record<string, boolean>>({});

  // Local calendar/time draft when rescheduling via Calendar
  const [draftISO, setDraftISO] = useState<string>(() => getTodayISO());
  const [draftDay, setDraftDay] = useState<string>("Today");
  const [draftTime, setDraftTime] = useState<string>("4:30 PM");

  const loadSampleBooking = () => {
    const sample = SERVICES[0];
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
      totalPaid: 646,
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
    <div className="bg-[#faf8f4] min-h-screen py-8 sm:py-10 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider">
              MY BOOKINGS &amp; WARRANTY
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-zinc-950 mt-1">
              Active &amp; Past Home Visits
            </h1>
          </div>
          <Link
            href="/services"
            className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            Book New Service <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white border border-[#e6e2da] rounded-xl p-10 text-center space-y-4">
            <div className="space-y-1">
              <h2 className="font-serif text-xl text-zinc-950">
                No active bookings yet
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 max-w-md mx-auto">
                When you confirm a service in Checkout, your live pro tracker, start-job OTP, reschedule calendar, and 30-day warranty claim appear here.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={loadSampleBooking}
                className="px-4 py-2 rounded-lg border border-[#e6e2da] hover:border-zinc-900 bg-white text-xs font-semibold text-zinc-900"
              >
                Load Sample Active Booking
              </button>
              <Link
                href="/services"
                className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-blue-600 text-white text-xs font-semibold transition-colors"
              >
                Browse Services
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const claimed = Boolean(warrantyClaimedIds[order.orderId]);
              const isRescheduling = rescheduleOpenId === order.orderId;
              return (
                <div
                  key={order.orderId}
                  className="bg-white border border-[#e6e2da] rounded-xl overflow-hidden"
                >
                  <div className="px-5 py-4 border-b border-[#e6e2da] bg-zinc-900 text-white flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <div>
                        <div className="font-mono text-xs font-semibold">{order.orderId}</div>
                        <div className="font-mono text-[11px] text-zinc-400">
                          Booked {order.createdAt} · {order.paymentMethod}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[10px] text-zinc-400">START-JOB OTP</div>
                      <div className="font-mono text-base font-bold tracking-widest text-emerald-400">
                        {order.otp}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="flex items-start gap-2 text-zinc-600">
                        <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-semibold text-zinc-950">
                            {order.slotDay}, {order.slotTime}
                          </div>
                          <div className="text-[11px] text-zinc-500">Confirmed arrival window</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 text-zinc-600">
                        <MapPin className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-semibold text-zinc-950">{order.city}</div>
                          <div className="text-[11px] text-zinc-500">{order.address}</div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-[#f0ece3] pt-3 space-y-2">
                      {order.items.map((item) => (
                        <div
                          key={item.uid}
                          className="flex items-center justify-between text-xs"
                        >
                          <div>
                            <span className="font-semibold text-zinc-950">
                              {item.quantity}× {item.title}
                            </span>
                            <span className="text-zinc-500 ml-1.5">
                              ({item.variantLabel})
                            </span>
                          </div>
                          <span className="font-mono font-semibold tabular-nums">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                      <div className="flex justify-between text-xs font-semibold pt-2 border-t border-[#f0ece3]">
                        <span>Total Paid (incl. GST)</span>
                        <span className="font-mono tabular-nums">
                          {formatINR(order.totalPaid)}
                        </span>
                      </div>
                    </div>

                    {/* Interactive Actions */}
                    <div className="pt-2 flex flex-wrap items-center gap-2">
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
                        className="px-3.5 py-2 rounded-lg border border-[#e6e2da] hover:border-zinc-900 text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        {isRescheduling ? "Close Reschedule" : "Reschedule Slot"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setWarrantyClaimedIds((prev) => ({
                            ...prev,
                            [order.orderId]: true,
                          }));
                          showToast(`Free warranty re-visit queued for ${order.orderId}`);
                        }}
                        disabled={claimed}
                        className={`px-3.5 py-2 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 ${
                          claimed
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-[#e6e2da] hover:border-zinc-900 text-zinc-700"
                        }`}
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        {claimed ? "Warranty Re-visit Queued ✓" : "Claim 30-Day Re-visit"}
                      </button>
                    </div>

                    {isRescheduling && (
                      <div className="p-4 rounded-xl bg-[#faf8f4] border border-[#e6e2da] space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-mono text-zinc-500 mr-1">
                            Quick slots:
                          </span>
                          {RESCHEDULE_OPTIONS.map((opt) => (
                            <button
                              key={`${opt.day}-${opt.time}`}
                              type="button"
                              onClick={() => {
                                rescheduleOrder(order.orderId, opt.day, opt.time);
                                setRescheduleOpenId(null);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-white border border-[#e6e2da] hover:border-blue-600 hover:text-blue-600 text-xs font-mono font-medium"
                            >
                              {opt.day}, {opt.time}
                            </button>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-[#e6e2da] space-y-3">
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
                                rescheduleOrder(order.orderId, draftDay, draftTime);
                                setRescheduleOpenId(null);
                              }}
                              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                            >
                              Confirm New Slot ({draftDay}, {draftTime})
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
