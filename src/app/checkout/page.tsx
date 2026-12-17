"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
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
import { SERVICES } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { SchedulePicker } from "@/components/schedule-picker";
import { cn, formatINR } from "@/lib/utils";

export default function CheckoutPage() {
  const {
    cart,
    addToCart,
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

  React.useEffect(() => {
    if (customLocation) {
      setAddress((prev) =>
        prev.includes(customLocation) ? prev : `Apt 402, ${customLocation}`
      );
    }
  }, [customLocation]);

  const [phone, setPhone] = useState("+91 98450 12490");
  const [notes, setNotes] = useState("Call on arrival; security gate code #4412");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "after">(
    "upi"
  );
  const [scheduleExpanded, setScheduleExpanded] = useState(false);
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState("");
  const [formError, setFormError] = useState("");

  React.useEffect(() => {
    setPromoInput(promoCode);
  }, [promoCode]);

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
  const taxableBase = Math.max(
    0,
    cartSubtotal - plusDiscount - promoDiscount + safetyFee
  );
  const gstAmount = Math.round(taxableBase * 0.18);
  const grandTotal = taxableBase + gstAmount + plusFee;
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const applyPromo = (overrideCode?: string) => {
    const code = (overrideCode ?? promoInput).trim().toUpperCase();
    if (!code) {
      setPromoCode("");
      setPromoInput("");
      setPromoFeedback("");
      return;
    }
    if (code === "UC200") {
      if (cartSubtotal < 999) {
        setPromoFeedback(
          `Add ${formatINR(999 - cartSubtotal)} more to unlock UC200 (-₹200).`
        );
        return;
      }
      setPromoInput("UC200");
      setPromoCode("UC200");
      setPromoFeedback("Applied UC200 (-₹200).");
    } else if (code === "FIRST10") {
      setPromoInput("FIRST10");
      setPromoCode("FIRST10");
      setPromoFeedback("Applied FIRST10 (10% off).");
    } else {
      setPromoFeedback("Try UC200 (orders ≥ ₹999) or FIRST10.");
    }
  };

  const handleConfirmOrder = () => {
    if (cart.length === 0) return;
    if (!address.trim()) {
      setFormError(
        "Please enter your apartment or street address before booking."
      );
      return;
    }
    if (!phone.trim()) {
      setFormError(
        "Please enter a contact phone number for technician arrival updates."
      );
      return;
    }
    setFormError("");
    const orderId = `UC-ORD-${Math.floor(10000 + Math.random() * 89999)}`;
    const otp = `${Math.floor(1000 + Math.random() * 9000)}`;
    addOrder({
      orderId,
      otp,
      createdAt: new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      city: currentCity.city,
      locality: currentCity.locality,
      address,
      slotDay: selectedDay,
      slotTime: selectedSlot,
      paymentMethod:
        paymentMethod === "upi"
          ? "UPI Instant"
          : paymentMethod === "card"
            ? "Credit / Debit Card"
            : "Pay After Service",
      totalPaid: grandTotal,
      items: [...cart],
    });
    clearCart();
  };

  if (lastOrder && cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#faf8f4] py-12 px-4 sm:px-6">
        <div className="mx-auto max-w-2xl overflow-hidden rounded-[24px] border border-[#e6e2da] bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-zinc-800 bg-zinc-950 px-6 py-5 text-white">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Dispatch confirmed · {lastOrder.createdAt}
                </div>
                <h1 className="font-sans text-lg font-semibold">
                  {lastOrder.orderId}
                </h1>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-wider text-zinc-400">
                Start-job OTP
              </div>
              <div className="font-mono text-xl font-bold tracking-widest text-emerald-400">
                {lastOrder.otp}
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 font-semibold text-emerald-800">
                Pro assigned ✓
              </div>
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 font-semibold text-blue-700">
                Kit verified ✓
              </div>
              <div className="rounded-xl border border-[#e6e2da] bg-[#faf8f4] p-3 font-medium text-zinc-700">
                {lastOrder.slotDay}, {lastOrder.slotTime}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6e2da] bg-[#faf8f4] p-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">Service Address</span>
                <span className="max-w-xs text-right font-medium text-zinc-950">
                  {lastOrder.address}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-500">Payment Mode</span>
                <span className="font-medium text-zinc-900">
                  {lastOrder.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#e6e2da] pt-2.5 font-semibold text-zinc-950">
                <span>Total Paid (incl. GST)</span>
                <span className="tabular-nums">
                  {formatINR(lastOrder.totalPaid)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Booked Services
              </div>
              {lastOrder.items.map((item) => (
                <div
                  key={item.uid}
                  className="flex items-center justify-between rounded-xl border border-[#e6e2da] px-4 py-3 text-sm"
                >
                  <div>
                    <span className="font-semibold text-zinc-950">
                      {item.quantity}× {item.title}
                    </span>
                    <span className="ml-1.5 text-xs text-zinc-500">
                      ({item.variantLabel})
                    </span>
                  </div>
                  <span className="font-semibold tabular-nums">
                    {formatINR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/bookings"
                onClick={() => setLastOrder(null)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
              >
                Track Booking &amp; Reschedule{" "}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/services"
                onClick={() => setLastOrder(null)}
                className="rounded-xl border border-[#e6e2da] px-4 py-2.5 text-xs font-semibold text-zinc-800 hover:border-zinc-400"
              >
                Book Another Service
              </Link>
              <Link
                href="/"
                onClick={() => setLastOrder(null)}
                className="rounded-xl border border-[#e6e2da] px-4 py-2.5 text-xs font-medium text-zinc-600 hover:border-zinc-400"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f4] pb-14">
      {/* Top Bar */}
      <div className="border-b border-[#e6e2da] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Continue browsing services
          </Link>
          <span className="text-xs font-medium text-zinc-500">
            {totalItemsCount} {totalItemsCount === 1 ? "service" : "services"} in booking
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Checkout &amp; dispatch
            </p>
            <h1 className="mt-1.5 font-sans text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Review &amp; confirm booking
            </h1>
          </div>
          {cart.length > 0 && (
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e6e2da] bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700">
              <CalendarDays className="h-3.5 w-3.5 text-blue-600" />
              <span>
                Slot: <strong className="text-zinc-950">{selectedDay}, {selectedSlot}</strong>
              </span>
            </div>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="rounded-[24px] border border-[#e6e2da] bg-white p-8 sm:p-12 text-center space-y-6">
            <div className="space-y-1.5">
              <h2 className="font-sans text-lg font-semibold text-zinc-950">
                Your booking bag is empty
              </h2>
              <p className="text-sm text-zinc-500">
                Add a service from the catalog or start with a popular option below.
              </p>
            </div>

            <div className="mx-auto grid max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
              {SERVICES.slice(0, 3).map((srv) => (
                <div
                  key={srv.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e6e2da] bg-[#faf8f4] p-4"
                >
                  <div>
                    <div className="text-[11px] font-medium text-zinc-500">
                      {srv.categoryName}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-zinc-950">
                      {srv.title}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold tabular-nums text-zinc-950">
                      {formatINR(srv.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          serviceId: srv.id,
                          slug: srv.slug,
                          title: srv.title,
                          code: srv.code,
                          variantId: srv.variants[0].id,
                          variantLabel: srv.variants[0].label,
                          addonIds: [],
                          addonLabels: [],
                          unitPrice: srv.price,
                          durationMins: srv.durationMins,
                          quantity: 1,
                        })
                      }
                      className="rounded-xl bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(340px,0.75fr)]">
            {/* Left Unified Booking Card */}
            <div className="overflow-hidden rounded-[24px] border border-[#e6e2da] bg-white divide-y divide-[#ece7de]">
              {/* 01: Selected Services */}
              <section id="checkout-items" className="p-5 sm:p-7 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium text-zinc-500">01</p>
                    <h2 className="mt-0.5 font-sans text-base font-semibold text-zinc-950">
                      Selected services ({totalItemsCount})
                    </h2>
                  </div>
                  <Link
                    href="/services"
                    className="rounded-full border border-[#e6e2da] bg-[#faf8f4] px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-950"
                  >
                    + Add more
                  </Link>
                </div>

                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.uid}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#ece7de] bg-[#faf8f4] px-4 py-3.5"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="text-sm font-semibold text-zinc-950">
                          {item.title}
                        </div>
                        <div className="text-xs text-zinc-600">
                          {item.variantLabel}
                        </div>
                        {item.addonLabels.length > 0 && (
                          <div className="text-xs font-medium text-blue-600">
                            + {item.addonLabels.join(", ")}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center rounded-xl border border-[#dcd6ca] bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.uid, -1)}
                            aria-label={`Decrease quantity of ${item.title}`}
                            className="p-2 text-zinc-600 hover:text-zinc-950"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums text-zinc-950">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.uid, 1)}
                            aria-label={`Increase quantity of ${item.title}`}
                            className="p-2 text-zinc-600 hover:text-zinc-950"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="w-20 text-right text-sm font-semibold tabular-nums text-zinc-950">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.uid)}
                          aria-label={`Remove ${item.title}`}
                          className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 02: Service Address */}
              <section id="checkout-address" className="p-5 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium text-zinc-500">02</p>
                    <h2 className="mt-0.5 flex items-center gap-2 font-sans text-base font-semibold text-zinc-950">
                      <MapPin className="h-4 w-4 text-zinc-500" />
                      Service address ({customLocation ?? currentCity.city})
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={detectCurrentLocation}
                    disabled={isLocating}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e2da] bg-[#faf8f4] px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-950"
                  >
                    <LocateFixed className="h-3.5 w-3.5 text-blue-600" />
                    {isLocating ? "Detecting..." : "Use current location"}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-zinc-600">
                      Street &amp; apartment
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="h-11 w-full rounded-xl border border-[#e6e2da] bg-[#faf8f4] px-3.5 text-sm text-zinc-950 outline-none transition-colors focus:border-zinc-950 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-600">
                      Contact phone
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-11 w-full rounded-xl border border-[#e6e2da] bg-[#faf8f4] px-3.5 text-sm tabular-nums text-zinc-950 outline-none transition-colors focus:border-zinc-950 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-600">
                      Gate / entry note
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="h-11 w-full rounded-xl border border-[#e6e2da] bg-[#faf8f4] px-3.5 text-sm text-zinc-950 outline-none transition-colors focus:border-zinc-950 focus:bg-white"
                    />
                  </div>
                </div>
              </section>

              {/* 03: Arrival Window (Collapsible, matching Service Detail page) */}
              <section id="checkout-slot" className="p-5 sm:p-7 space-y-3">
                <div>
                  <p className="text-[11px] font-medium text-zinc-500">03</p>
                  <h2 className="mt-0.5 font-sans text-base font-semibold text-zinc-950">
                    Arrival window
                  </h2>
                </div>

                <button
                  type="button"
                  aria-expanded={scheduleExpanded}
                  aria-controls="checkout-schedule-panel"
                  onClick={() => setScheduleExpanded((v) => !v)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border border-[#e6e2da] bg-[#faf8f4] px-4 py-3 text-left transition-colors hover:border-zinc-400"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <CalendarDays className="h-5 w-5 shrink-0 text-zinc-600" />
                    <span className="min-w-0">
                      <span className="block text-[11px] text-zinc-500">
                        Scheduled visit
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
                    id="checkout-schedule-panel"
                    className="rounded-2xl border border-[#ece7de] bg-zinc-50 p-3.5 sm:p-4"
                  >
                    <SchedulePicker compact />
                  </div>
                )}
              </section>

              {/* 04: Payment Method */}
              <section id="checkout-payment" className="p-5 sm:p-7 space-y-3">
                <div>
                  <p className="text-[11px] font-medium text-zinc-500">04</p>
                  <h2 className="mt-0.5 flex items-center gap-2 font-sans text-base font-semibold text-zinc-950">
                    <CreditCard className="h-4 w-4 text-zinc-500" />
                    Payment method
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {[
                    { id: "upi", label: "UPI Instant", sub: "GPay / PhonePe" },
                    { id: "card", label: "Card", sub: "Visa / Mastercard" },
                    {
                      id: "after",
                      label: "Pay After Service",
                      sub: "QR or Card on site",
                    },
                  ].map((pm) => {
                    const active = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setPaymentMethod(pm.id as typeof paymentMethod)
                        }
                        className={cn(
                          "rounded-2xl border p-3.5 text-left transition-colors",
                          active
                            ? "border-zinc-950 bg-zinc-950 text-white shadow-[0_4px_12px_-8px_rgba(0,0,0,0.45)]"
                            : "border-[#e6e2da] bg-[#faf8f4] text-zinc-900 hover:border-zinc-400"
                        )}
                      >
                        <div className="text-sm font-semibold">{pm.label}</div>
                        <div
                          className={cn(
                            "mt-0.5 text-xs",
                            active ? "text-zinc-300" : "text-zinc-500"
                          )}
                        >
                          {pm.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Right: Clean Order Summary Card */}
            <aside className="overflow-hidden rounded-[24px] border border-[#e6e2da] bg-white lg:sticky lg:top-24">
              <div className="border-b border-[#ece7de] px-6 py-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                  Order summary
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <h2 className="font-sans text-lg font-semibold text-zinc-950">
                    Price breakdown
                  </h2>
                  <span className="text-xs font-medium text-emerald-700">
                    Fixed upfront rates
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-5">
                {/* UC Plus Plan */}
                <button
                  type="button"
                  aria-pressed={ucPlus}
                  onClick={() => setUcPlus(!ucPlus)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-colors",
                    ucPlus
                      ? "border-blue-600 bg-blue-50/50"
                      : "border-[#e6e2da] bg-[#faf8f4] hover:border-zinc-400"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                        ucPlus
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-zinc-300 bg-white text-transparent"
                      )}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <div>
                      <div className="text-xs sm:text-sm font-semibold text-zinc-950">
                        UC Plus 6-Month Plan (+₹199)
                      </div>
                      <div className="mt-0.5 text-xs text-zinc-500">
                        Save 15% on this order &amp; priority slots
                      </div>
                    </div>
                  </div>
                </button>

                {/* Promo Code */}
                <div className="space-y-2.5">
                  <div className="flex gap-2">
                    <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#e6e2da] bg-[#faf8f4] px-3">
                      <Tag className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code"
                        className="h-10 w-full bg-transparent text-xs font-medium uppercase outline-none placeholder:normal-case"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => applyPromo()}
                      className="rounded-xl border border-[#e6e2da] bg-white px-4 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-950"
                    >
                      Apply
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => applyPromo("UC200")}
                      className={cn(
                        "rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors",
                        normalizedPromo === "UC200"
                          ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                          : "border-[#e6e2da] bg-[#faf8f4] text-zinc-700 hover:border-zinc-400"
                      )}
                    >
                      {normalizedPromo === "UC200"
                        ? "✓ UC200 (-₹200)"
                        : "UC200 (-₹200)"}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPromo("FIRST10")}
                      className={cn(
                        "rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors",
                        normalizedPromo === "FIRST10"
                          ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                          : "border-[#e6e2da] bg-[#faf8f4] text-zinc-700 hover:border-zinc-400"
                      )}
                    >
                      {normalizedPromo === "FIRST10"
                        ? "✓ FIRST10 (10%)"
                        : "FIRST10 (10% off)"}
                    </button>
                  </div>
                  {promoFeedback && (
                    <div className="text-xs font-medium text-blue-600">
                      {promoFeedback}
                    </div>
                  )}
                </div>

                {/* Invoice Totals */}
                <div className="space-y-2.5 border-t border-[#ece7de] pt-4 text-sm">
                  <div className="flex justify-between text-zinc-600">
                    <span>Services subtotal</span>
                    <span className="tabular-nums font-medium text-zinc-900">
                      {formatINR(cartSubtotal)}
                    </span>
                  </div>
                  {ucPlus && (
                    <>
                      <div className="flex justify-between text-emerald-700">
                        <span>UC Plus discount (15%)</span>
                        <span className="tabular-nums font-medium">
                          -{formatINR(plusDiscount)}
                        </span>
                      </div>
                      <div className="flex justify-between text-zinc-600">
                        <span>UC Plus plan fee</span>
                        <span className="tabular-nums font-medium text-zinc-900">
                          {formatINR(plusFee)}
                        </span>
                      </div>
                    </>
                  )}
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Promo ({normalizedPromo})</span>
                      <span className="tabular-nums font-medium">
                        -{formatINR(promoDiscount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-600">
                    <span>Hygiene &amp; ₹10k cover</span>
                    <span className="tabular-nums font-medium text-zinc-900">
                      {formatINR(safetyFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Taxes &amp; GST (18%)</span>
                    <span className="tabular-nums font-medium text-zinc-900">
                      {formatINR(gstAmount)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-[#ece7de] pt-3">
                    <span className="text-sm font-semibold text-zinc-950">
                      Total payable
                    </span>
                    <span className="text-2xl font-semibold tracking-tight tabular-nums text-zinc-950">
                      {formatINR(grandTotal)}
                    </span>
                  </div>
                </div>

                {formError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                    {formError}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleConfirmOrder}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
                >
                  Confirm &amp; Dispatch Pro <ArrowRight className="h-4 w-4" />
                </button>

                <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-500">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Free reschedule up to 2 hrs before slot</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
