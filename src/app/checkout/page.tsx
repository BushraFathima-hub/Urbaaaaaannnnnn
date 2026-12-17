"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ShieldCheck,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Tag,
  MapPin,
  Clock,
  CreditCard,
  LocateFixed,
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
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState("");
  const [formError, setFormError] = useState("");

  React.useEffect(() => {
    setPromoInput(promoCode);
  }, [promoCode]);

  // Pricing math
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
      setPromoInput("");
      setPromoFeedback("");
      return;
    }
    if (code === "UC200") {
      if (cartSubtotal < 999) {
        setPromoFeedback(`Add ${formatINR(999 - cartSubtotal)} more to unlock UC200 (-₹200).`);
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
      setFormError("Please enter your apartment or street address before booking.");
      return;
    }
    if (!phone.trim()) {
      setFormError("Please enter a contact phone number for technician arrival updates.");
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

  // Confirmation Receipt State
  if (lastOrder && cart.length === 0) {
    return (
      <div className="bg-zinc-50 min-h-screen py-12 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-sm">
          <div className="px-6 py-5 border-b border-zinc-200 bg-zinc-950 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <div>
                <div className="font-mono text-[11px] text-zinc-400">
                  DISPATCH CONFIRMED · {lastOrder.createdAt}
                </div>
                <h1 className="text-base font-semibold">{lastOrder.orderId}</h1>
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-[10px] text-zinc-400">START-JOB OTP</div>
              <div className="font-mono text-lg font-bold tracking-widest text-emerald-400">
                {lastOrder.otp}
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Live Telemetry Steps */}
            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
              <div className="p-2.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 font-semibold">
                1. PRO ASSIGNED ✓
              </div>
              <div className="p-2.5 rounded-lg border border-blue-200 bg-blue-50 text-blue-700 font-semibold">
                2. KIT VERIFIED ✓
              </div>
              <div className="p-2.5 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600">
                3. {lastOrder.slotDay}, {lastOrder.slotTime}
              </div>
            </div>

            <div className="rounded-lg border border-zinc-200 p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-500">Service Address</span>
                <span className="font-medium text-zinc-950 text-right max-w-xs">
                  {lastOrder.address}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Payment Mode</span>
                <span className="font-mono text-zinc-900">{lastOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-zinc-100 font-semibold">
                <span>Total Billed (incl. GST)</span>
                <span className="font-mono text-sm tabular-nums">
                  {formatINR(lastOrder.totalPaid)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase text-zinc-400">
                Booked Services
              </div>
              {lastOrder.items.map((item) => (
                <div
                  key={item.uid}
                  className="flex items-center justify-between text-xs border border-zinc-200 rounded-lg px-3.5 py-2.5"
                >
                  <div>
                    <span className="font-medium text-zinc-950">
                      {item.quantity}× {item.title}
                    </span>
                    <span className="text-zinc-500 ml-1.5">({item.variantLabel})</span>
                  </div>
                  <span className="font-mono font-semibold tabular-nums">
                    {formatINR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/bookings"
                onClick={() => setLastOrder(null)}
                className="px-4 py-2 rounded-lg bg-zinc-950 hover:bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                Track Booking &amp; Reschedule <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/services"
                onClick={() => setLastOrder(null)}
                className="px-4 py-2 rounded-lg border border-zinc-200 hover:border-zinc-400 text-xs font-semibold text-zinc-800"
              >
                Book Another Service
              </Link>
              <Link
                href="/"
                onClick={() => setLastOrder(null)}
                className="px-4 py-2 rounded-lg border border-zinc-200 hover:border-zinc-400 text-xs font-medium text-zinc-600"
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
    <div className="bg-[#faf8f4] min-h-screen py-8 sm:py-10 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider">
              CHECKOUT &amp; DISPATCH
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-zinc-950 mt-1">
              Review &amp; Confirm Booking
            </h1>
          </div>
          <Link href="/services" className="text-xs font-semibold text-blue-600 hover:underline">
            + Add more services
          </Link>
        </div>

        {/* Interactive 3-Step Visual Progress Funnel */}
        <div className="grid grid-cols-3 gap-2 bg-white border border-[#e6e2da] rounded-xl p-1.5 text-xs">
          <a
            href="#checkout-items"
            className={cn(
              "px-3 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors",
              cart.length > 0
                ? "bg-zinc-900 text-white"
                : "bg-[#faf8f4] text-zinc-800"
            )}
          >
            <span className="font-mono text-[11px] text-emerald-400">
              {cart.length > 0 ? "✓" : "01"}
            </span>
            <span className="truncate">Review Services</span>
          </a>
          <a
            href="#checkout-address"
            className={cn(
              "px-3 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors",
              address.trim() && phone.trim()
                ? "bg-[#faf8f4] text-zinc-900 border border-[#e6e2da]"
                : "bg-amber-50 text-amber-900 border border-amber-200"
            )}
          >
            <span className="font-mono text-[11px] text-blue-600">
              {address.trim() && phone.trim() ? "✓" : "02"}
            </span>
            <span className="truncate">Address &amp; Slot</span>
          </a>
          <a
            href="#checkout-payment"
            className="px-3 py-2 rounded-lg bg-[#faf8f4] text-zinc-800 border border-[#e6e2da] font-medium flex items-center gap-2 hover:border-zinc-400 transition-colors"
          >
            <span className="font-mono text-[11px] text-emerald-600">03</span>
            <span className="truncate">Payment &amp; OTP</span>
          </a>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white border border-zinc-200 rounded-xl p-10 text-center space-y-5">
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-zinc-950">
                Your checkout cart is empty
              </h2>
              <p className="text-xs text-zinc-500">
                Add a service from the catalog or quick-add a popular protocol below to test the checkout flow.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto text-left">
              {SERVICES.slice(0, 3).map((srv) => (
                <div
                  key={srv.id}
                  className="border border-zinc-200 rounded-lg p-3.5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="font-mono text-[10px] text-zinc-400">{srv.code}</div>
                    <div className="text-xs font-semibold text-zinc-950 mt-0.5">
                      {srv.title}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold">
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
                      className="px-2.5 py-1 rounded bg-zinc-950 text-white text-[11px] font-medium"
                    >
                      + Quick Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Cart Items, Address, Slot, Payment */}
            <div className="lg:col-span-7 space-y-5">
              {/* 1. Cart Line Items */}
              <div id="checkout-items" className="bg-white border border-[#e6e2da] rounded-xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-zinc-200 bg-zinc-50 flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-950">
                    1. Selected Services ({cart.length})
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">FIXED RATE</span>
                </div>
                <div className="divide-y divide-zinc-100">
                  {cart.map((item) => (
                    <div
                      key={item.uid}
                      className="p-5 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="font-mono text-[10px] text-zinc-400">{item.code}</div>
                        <div className="text-sm font-semibold text-zinc-950">{item.title}</div>
                        <div className="text-xs text-zinc-500">{item.variantLabel}</div>
                        {item.addonLabels.length > 0 && (
                          <div className="text-xs text-blue-600">
                            + {item.addonLabels.join(", ")}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="inline-flex items-center border border-zinc-200 rounded-md">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.uid, -1)}
                            className="px-2 py-1 text-zinc-600 hover:bg-zinc-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-mono tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.uid, 1)}
                            className="px-2 py-1 text-zinc-600 hover:bg-zinc-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-semibold tabular-nums w-20 text-right">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.uid)}
                          className="p-1 text-zinc-400 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Service Address */}
              <div id="checkout-address" className="bg-white border border-[#e6e2da] rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-semibold text-zinc-950 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-blue-600" /> 2. Service Address ({customLocation ?? currentCity.city})
                  </div>
                  <button
                    type="button"
                    onClick={detectCurrentLocation}
                    disabled={isLocating}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition-colors"
                  >
                    <LocateFixed className="w-3.5 h-3.5" />
                    {isLocating ? "Detecting..." : "Use Current Location"}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-mono text-zinc-500 mb-1">
                      STREET &amp; APARTMENT
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-zinc-200 text-xs text-zinc-950 outline-none focus:border-zinc-950"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-zinc-500 mb-1">
                      CONTACT PHONE
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-zinc-200 text-xs font-mono text-zinc-950 outline-none focus:border-zinc-950"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-zinc-500 mb-1">
                      GATE / ENTRY NOTE
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3 py-2 rounded-md border border-zinc-200 text-xs text-zinc-950 outline-none focus:border-zinc-950"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Arrival Slot (Any Date & Time) */}
              <div id="checkout-slot" className="bg-white border border-[#e6e2da] rounded-xl p-5 space-y-3">
                <div className="text-sm font-semibold text-zinc-950 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-600" /> 3. Schedule Any Date &amp; Time
                </div>
                <SchedulePicker />
              </div>

              {/* 4. Payment Mode */}
              <div id="checkout-payment" className="bg-white border border-[#e6e2da] rounded-xl p-5 space-y-3">
                <div className="text-xs font-semibold text-zinc-950 flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-zinc-700" /> 4. Payment Method
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: "upi", label: "UPI Instant", sub: "GPay / PhonePe" },
                    { id: "card", label: "Card", sub: "Visa / Mastercard" },
                    { id: "after", label: "Pay After Service", sub: "QR or Card on site" },
                  ].map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id as typeof paymentMethod)}
                      className={cn(
                        "p-3 rounded-lg border text-left transition-colors",
                        paymentMethod === pm.id
                          ? "border-zinc-950 bg-zinc-950 text-white"
                          : "border-zinc-200 hover:border-zinc-400"
                      )}
                    >
                      <div className="text-xs font-semibold">{pm.label}</div>
                      <div
                        className={cn(
                          "text-[11px] mt-0.5",
                          paymentMethod === pm.id ? "text-zinc-300" : "text-zinc-500"
                        )}
                      >
                        {pm.sub}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Itemized Invoice & Promo */}
            <div className="lg:col-span-5">
              <div className="sticky top-20 bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-xs">
                <div className="px-5 py-4 border-b border-zinc-200 bg-zinc-50 flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-950">
                    Itemized GST Summary
                  </span>
                  <span className="font-mono text-[11px] text-emerald-700">AUDITED</span>
                </div>

                <div className="p-5 space-y-4">
                  {/* UC Plus Toggle */}
                  <button
                    type="button"
                    onClick={() => setUcPlus(!ucPlus)}
                    className="w-full text-left border border-zinc-200 rounded-lg p-3 bg-zinc-50 hover:border-zinc-400 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-semibold text-zinc-950">
                        UC Plus 6-Month Plan (+₹199)
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        Instant 15% off this order &amp; priority slots
                      </div>
                    </div>
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded font-mono text-[11px]",
                        ucPlus ? "bg-blue-600 text-white" : "bg-white border border-zinc-300"
                      )}
                    >
                      {ucPlus ? "ON" : "ADD"}
                    </span>
                  </button>

                  {/* Promo Code + Quick 1-Tap Offers */}
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <div className="flex-1 flex items-center gap-2 border border-[#e6e2da] rounded-lg px-3 py-1.5">
                        <Tag className="w-3.5 h-3.5 text-zinc-400" />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Promo (try UC200 or FIRST10)"
                          className="flex-1 text-xs font-mono uppercase outline-none bg-transparent"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => applyPromo()}
                        className="px-3.5 py-1.5 rounded-lg border border-[#e6e2da] hover:border-zinc-900 text-xs font-semibold"
                      >
                        Apply
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => applyPromo("UC200")}
                        className={cn(
                          "px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors",
                          normalizedPromo === "UC200"
                            ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                            : "border-[#e6e2da] bg-[#faf8f4] text-zinc-700 hover:border-blue-500"
                        )}
                      >
                        {normalizedPromo === "UC200" ? "✓ UC200 (-₹200)" : "Tap UC200 (-₹200)"}
                      </button>
                      <button
                        type="button"
                        onClick={() => applyPromo("FIRST10")}
                        className={cn(
                          "px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors",
                          normalizedPromo === "FIRST10"
                            ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                            : "border-[#e6e2da] bg-[#faf8f4] text-zinc-700 hover:border-blue-500"
                        )}
                      >
                        {normalizedPromo === "FIRST10" ? "✓ FIRST10 (10%)" : "Tap FIRST10 (10% off)"}
                      </button>
                    </div>
                    {promoFeedback && (
                      <div className="text-[11px] font-medium text-blue-600">{promoFeedback}</div>
                    )}
                  </div>

                  {/* Invoice Rows */}
                  <div className="space-y-2 pt-3 border-t border-zinc-200 text-xs">
                    <div className="flex justify-between text-zinc-600">
                      <span>Services Subtotal</span>
                      <span className="font-mono tabular-nums">{formatINR(cartSubtotal)}</span>
                    </div>
                    {ucPlus && (
                      <>
                        <div className="flex justify-between text-emerald-700">
                          <span>UC Plus Discount (15%)</span>
                          <span className="font-mono tabular-nums">
                            -{formatINR(plusDiscount)}
                          </span>
                        </div>
                        <div className="flex justify-between text-zinc-600">
                          <span>UC Plus Plan Fee</span>
                          <span className="font-mono tabular-nums">{formatINR(plusFee)}</span>
                        </div>
                      </>
                    )}
                    {promoDiscount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Promo ({normalizedPromo})</span>
                        <span className="font-mono tabular-nums">
                          -{formatINR(promoDiscount)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-zinc-600">
                      <span>Hygiene &amp; ₹10k Damage Cover Fee</span>
                      <span className="font-mono tabular-nums">{formatINR(safetyFee)}</span>
                    </div>
                    <div className="flex justify-between text-zinc-600">
                      <span>Taxes &amp; GST (18%)</span>
                      <span className="font-mono tabular-nums">{formatINR(gstAmount)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold text-zinc-950 pt-2 border-t border-zinc-200">
                      <span>Total Payable</span>
                      <span className="font-mono text-base tabular-nums">
                        {formatINR(grandTotal)}
                      </span>
                    </div>
                  </div>

                  {formError && (
                    <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                      {formError}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleConfirmOrder}
                    className="w-full py-3 rounded-lg bg-zinc-900 hover:bg-blue-600 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    Confirm &amp; Dispatch Pro ({selectedDay}, {selectedSlot}) <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono text-zinc-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Free reschedule up to 2 hrs before slot
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
