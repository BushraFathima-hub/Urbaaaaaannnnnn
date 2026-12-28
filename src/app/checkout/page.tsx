"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  LocateFixed,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Tag,
  Trash2,
} from "lucide-react";
import { useBooking } from "@/context/booking-context";
import { SchedulePicker } from "@/components/schedule-picker";
import { cn, formatINR } from "@/lib/utils";

export default function CheckoutPage() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    currentCity,
    customLocation,
    detectCurrentLocation,
    isLocating,
    ucPlus,
    setUcPlus,
    promoCode,
    setPromoCode,
    selectedDay,
    selectedSlot,
    lastOrder,
    setLastOrder,
    addOrder,
  } = useBooking();

  const [address, setAddress] = useState(
    `Apt 402, Meridian Residency, ${customLocation ?? currentCity.locality}`
  );
  const [phone, setPhone] = useState("+91 98450 12490");
  const [notes, setNotes] = useState("Call on arrival; security gate code #4412");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "after">("upi");
  const [scheduleExpanded, setScheduleExpanded] = useState(false);
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setPromoInput(promoCode);
  }, [promoCode]);

  useEffect(() => {
    if (customLocation) {
      setAddress((prev) =>
        prev.includes(customLocation) ? prev : `Apt 402, ${customLocation}`
      );
    }
  }, [customLocation]);

  const plusDiscount = ucPlus ? Math.round(cartSubtotal * 0.15) : 0;
  const plusFee = ucPlus ? 199 : 0;
  const normalizedPromo = promoCode.trim().toUpperCase();
  const promoDiscount =
    normalizedPromo === "UC200" && cartSubtotal >= 999
      ? 200
      : normalizedPromo === "FIRST10"
        ? Math.round(cartSubtotal * 0.1)
        : 0;
  const safetyFee = cart.length > 0 ? 49 : 0;
  const taxableBase = Math.max(0, cartSubtotal - plusDiscount - promoDiscount + safetyFee);
  const gstAmount = Math.round(taxableBase * 0.18);
  const grandTotal = taxableBase + gstAmount + plusFee;

  const applyPromo = (overrideCode?: string) => {
    const code = (overrideCode ?? promoInput).trim().toUpperCase();
    if (!code) {
      setPromoCode("");
      setPromoFeedback("");
      return;
    }
    if (code === "UC200") {
      if (cartSubtotal < 999) {
        setPromoFeedback("Add items worth ₹999+ to unlock UC200.");
        return;
      }
      setPromoCode("UC200");
      setPromoFeedback("UC200 applied (-₹200).");
      return;
    }
    if (code === "FIRST10") {
      setPromoCode("FIRST10");
      setPromoFeedback("FIRST10 applied (10% off).");
      return;
    }
    setPromoFeedback("Try UC200 or FIRST10.");
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (address.trim().length < 6) {
      setFormError("Please enter your street & apartment address.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setFormError("");

    const order = {
      orderId: `UC-ORD-${Math.floor(10000 + Math.random() * 89999)}`,
      otp: String(Math.floor(1000 + Math.random() * 8999)),
      createdAt: "Just now",
      city: currentCity.city,
      locality: customLocation ?? currentCity.locality,
      address: address.trim(),
      slotDay: selectedDay,
      slotTime: selectedSlot,
      paymentMethod:
        paymentMethod === "upi"
          ? "UPI Instant"
          : paymentMethod === "card"
            ? "Card"
            : "Pay After Service",
      totalPaid: grandTotal,
      items: cart.map((item) => ({ ...item })),
    };

    addOrder(order);
    clearCart();
  };

  if (lastOrder && cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#faf8f4] py-12 px-4 sm:px-6">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#e6e2da] bg-white overflow-hidden">
          <div className="bg-zinc-950 p-6 text-white flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="h-4 w-4" /> Booking Confirmed
              </div>
              <h1 className="font-serif text-3xl">{lastOrder.orderId}</h1>
              <p className="text-xs text-zinc-400">
                {lastOrder.slotDay}, {lastOrder.slotTime} · {lastOrder.paymentMethod}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                Start OTP
              </p>
              <p className="font-mono text-3xl font-bold text-emerald-400 tabular-nums">
                {lastOrder.otp}
              </p>
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div className="rounded-xl bg-[#faf8f4] border border-[#eee8df] p-4 text-xs text-zinc-700 space-y-1">
              <div className="font-semibold text-zinc-950 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-blue-600" /> {lastOrder.city}
              </div>
              <p>{lastOrder.address}</p>
            </div>

            <div className="divide-y divide-[#eee8df] border-y border-[#eee8df]">
              {lastOrder.items.map((item) => (
                <div
                  key={item.uid}
                  className="py-3 flex justify-between text-sm"
                >
                  <div>
                    <div className="font-medium text-zinc-950">
                      {item.quantity}× {item.title}
                    </div>
                    <div className="text-xs text-zinc-500">{item.variantLabel}</div>
                  </div>
                  <span className="font-semibold tabular-nums">
                    {formatINR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-base font-semibold text-zinc-950">
              <span>Total Paid (incl. GST)</span>
              <span className="tabular-nums">{formatINR(lastOrder.totalPaid)}</span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/bookings"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600"
              >
                View My Bookings <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                onClick={() => setLastOrder(null)}
                className="inline-flex items-center justify-center rounded-xl border border-[#e6e2da] px-5 py-3 text-sm font-semibold text-zinc-800 hover:border-zinc-950"
              >
                Browse Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f4] py-8 sm:py-12 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Add more services
            </Link>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-zinc-950">
              Review &amp; Confirm Booking
            </h1>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-2xl border border-[#e6e2da] bg-white p-12 text-center space-y-4">
            <h2 className="font-serif text-2xl text-zinc-950">Your booking bag is empty</h2>
            <p className="text-sm text-zinc-600">
              Add a home service or Native appliance to schedule your visit.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-600"
            >
              Explore Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="grid gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              {/* Items */}
              <section className="rounded-2xl border border-[#e6e2da] bg-white p-5 space-y-3">
                <h2 className="text-sm font-semibold text-zinc-950">
                  1. Selected Services ({cart.reduce((s, i) => s + i.quantity, 0)})
                </h2>
                <div className="divide-y divide-[#eee8df]">
                  {cart.map((item) => (
                    <div key={item.uid} className="py-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-zinc-950">{item.title}</div>
                        <div className="text-xs text-zinc-500">{item.variantLabel}</div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <div className="inline-flex items-center rounded-lg border border-[#e6e2da]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.uid, -1)}
                            className="p-1.5 text-zinc-700 hover:bg-[#faf8f4]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.uid, 1)}
                            className="p-1.5 text-zinc-700 hover:bg-[#faf8f4]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="w-16 text-right text-sm font-semibold tabular-nums">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.uid)}
                          className="text-zinc-400 hover:text-rose-600"
                          aria-label={`Remove ${item.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Address */}
              <section className="rounded-2xl border border-[#e6e2da] bg-white p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-semibold text-zinc-950">
                    2. Address ({currentCity.city})
                  </h2>
                  <button
                    type="button"
                    onClick={detectCurrentLocation}
                    disabled={isLocating}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-60"
                  >
                    <LocateFixed className="h-3.5 w-3.5" />
                    {isLocating ? "Detecting..." : "Use GPS"}
                  </button>
                </div>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, apartment, landmark"
                  className="w-full rounded-xl border border-[#e6e2da] px-3.5 py-2.5 text-sm outline-none focus:border-zinc-950"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile number"
                    className="w-full rounded-xl border border-[#e6e2da] px-3.5 py-2.5 text-sm outline-none focus:border-zinc-950"
                  />
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Entry / gate note"
                    className="w-full rounded-xl border border-[#e6e2da] px-3.5 py-2.5 text-sm outline-none focus:border-zinc-950"
                  />
                </div>
              </section>

              {/* Schedule */}
              <section className="rounded-2xl border border-[#e6e2da] bg-white p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-zinc-950 flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-zinc-600" />
                    3. Arrival Slot: {selectedDay}, {selectedSlot}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setScheduleExpanded((v) => !v)}
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    {scheduleExpanded ? "Hide calendar" : "Change slot"}
                  </button>
                </div>
                {scheduleExpanded && <SchedulePicker compact />}
              </section>

              {/* Payment */}
              <section className="rounded-2xl border border-[#e6e2da] bg-white p-5 space-y-3">
                <h2 className="text-sm font-semibold text-zinc-950 flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-zinc-600" /> 4. Payment Method
                </h2>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: "upi" as const, label: "UPI Instant" },
                    { id: "card" as const, label: "Credit / Debit" },
                    { id: "after" as const, label: "Pay After Service" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={cn(
                        "rounded-xl border px-3 py-3 text-xs font-semibold transition-colors",
                        paymentMethod === opt.id
                          ? "border-zinc-950 bg-zinc-950 text-white"
                          : "border-[#e6e2da] bg-[#faf8f4] text-zinc-700 hover:border-zinc-400"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-[#e6e2da] bg-white p-5 space-y-4">
                <h2 className="text-sm font-semibold text-zinc-950">
                  Payment Summary
                </h2>

                <button
                  type="button"
                  onClick={() => setUcPlus(!ucPlus)}
                  className={cn(
                    "w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors",
                    ucPlus
                      ? "border-emerald-300 bg-emerald-50/70"
                      : "border-[#e6e2da] bg-[#faf8f4]"
                  )}
                >
                  <div>
                    <div className="text-xs font-semibold text-zinc-950">
                      UC Plus 6-Month Pass (+₹199)
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      Instant 15% off this order &amp; priority slots
                    </div>
                  </div>
                  <span
                    className={cn(
                      "rounded-md px-2.5 py-1 text-[11px] font-semibold",
                      ucPlus ? "bg-emerald-600 text-white" : "bg-zinc-950 text-white"
                    )}
                  >
                    {ucPlus ? "Added" : "Add"}
                  </span>
                </button>

                <div className="space-y-2">
                  <div className="flex gap-2">
                    <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#e6e2da] px-3 py-2">
                      <Tag className="h-3.5 w-3.5 text-zinc-400" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (UC200 / FIRST10)"
                        className="w-full text-xs outline-none uppercase"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => applyPromo()}
                      className="rounded-xl border border-[#e6e2da] px-4 py-2 text-xs font-semibold text-zinc-900 hover:border-zinc-950"
                    >
                      Apply
                    </button>
                  </div>
                  <div className="flex gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => applyPromo("UC200")}
                      className="rounded-md bg-[#faf8f4] border border-[#e6e2da] px-2.5 py-1 font-medium text-zinc-700 hover:border-zinc-900"
                    >
                      UC200 (-₹200)
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPromo("FIRST10")}
                      className="rounded-md bg-[#faf8f4] border border-[#e6e2da] px-2.5 py-1 font-medium text-zinc-700 hover:border-zinc-900"
                    >
                      FIRST10 (10% off)
                    </button>
                  </div>
                  {promoFeedback && (
                    <p className="text-[11px] font-medium text-emerald-700">
                      {promoFeedback}
                    </p>
                  )}
                </div>

                <div className="space-y-2 border-t border-[#eee8df] pt-3 text-xs">
                  <div className="flex justify-between text-zinc-600">
                    <span>Services subtotal</span>
                    <span className="tabular-nums">{formatINR(cartSubtotal)}</span>
                  </div>
                  {plusDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>UC Plus (15% off)</span>
                      <span className="tabular-nums">-{formatINR(plusDiscount)}</span>
                    </div>
                  )}
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Promo ({normalizedPromo})</span>
                      <span className="tabular-nums">-{formatINR(promoDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-600">
                    <span>Hygiene &amp; ₹10k cover</span>
                    <span className="tabular-nums">{formatINR(safetyFee)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Taxes &amp; GST (18%)</span>
                    <span className="tabular-nums">{formatINR(gstAmount)}</span>
                  </div>
                  {plusFee > 0 && (
                    <div className="flex justify-between text-zinc-600">
                      <span>UC Plus pass</span>
                      <span className="tabular-nums">{formatINR(plusFee)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#e6e2da] pt-3 text-base font-semibold text-zinc-950">
                    <span>Total Payable</span>
                    <span className="tabular-nums">{formatINR(grandTotal)}</span>
                  </div>
                </div>

                {formError && (
                  <p className="rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 text-sm font-semibold text-white hover:bg-blue-600 transition-colors"
                >
                  Confirm &amp; Dispatch ({formatINR(grandTotal)})
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  Free reschedule up to 2 hrs before slot
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
