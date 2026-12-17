"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Tag,
  CheckCircle2,
} from "lucide-react";
import { SERVICES } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import { SchedulePicker } from "@/components/schedule-picker";
import { formatINR } from "@/lib/utils";

export function CartDrawer() {
  const {
    cart,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateQuantity,
    removeFromCart,
    quickAddService,
    cartSubtotal,
    ucPlus,
    setUcPlus,
    promoCode,
    setPromoCode,
    selectedDay,
    selectedSlot,
    showToast,
  } = useBooking();

  const [editingSlot, setEditingSlot] = useState(false);

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartDrawerOpen, setCartDrawerOpen]);

  if (!cartDrawerOpen) return null;

  const plusDiscount = ucPlus ? Math.round(cartSubtotal * 0.15) : 0;
  const normalizedPromo = promoCode.trim().toUpperCase();
  const promoDiscount =
    normalizedPromo === "UC200" && cartSubtotal >= 999
      ? 200
      : normalizedPromo === "FIRST10"
        ? Math.round(cartSubtotal * 0.1)
        : 0;
  const finalPreview = Math.max(
    0,
    cartSubtotal - plusDiscount - promoDiscount + (ucPlus ? 199 : 0)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Booking Summary"
    >
      <div
        className="fixed inset-0 bg-zinc-950/35 backdrop-blur-xs"
        onClick={() => setCartDrawerOpen(false)}
      />
      <aside className="relative h-[100dvh] w-full max-w-md bg-white border-l border-[#e6e2da] flex flex-col shadow-xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#e6e2da] flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-serif text-lg text-zinc-950">Booking Summary</h2>
            <div className="flex items-center gap-2 text-xs text-zinc-600 mt-0.5">
              <span>
                Slot: {selectedDay}, {selectedSlot}
              </span>
              <button
                type="button"
                onClick={() => setEditingSlot((v) => !v)}
                className="font-semibold text-blue-600 hover:underline"
              >
                {editingSlot ? "Done" : "Change"}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close booking summary"
            className="p-1.5 rounded-lg hover:bg-[#faf8f4] text-zinc-500"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable Content + Inline Slot Picker */}
        <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 space-y-3 [-webkit-overflow-scrolling:touch]">
          {editingSlot && (
            <div className="p-4 rounded-xl border border-[#e6e2da] bg-[#faf8f4]">
              <SchedulePicker compact />
            </div>
          )}

          {cart.length === 0 ? (
            <div className="space-y-4">
              <div className="border border-dashed border-[#d9d3c7] bg-[#faf8f4] rounded-xl p-6 text-center space-y-3">
                <p className="text-sm font-medium text-zinc-700">
                  Your booking cart is empty.
                </p>
                <p className="text-xs text-zinc-500">
                  Start with a fixed-rate doorstep service or browse the full catalog.
                </p>
                <Link
                  href="/services"
                  onClick={() => setCartDrawerOpen(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-blue-600 text-white text-xs font-semibold transition-colors"
                >
                  Browse All Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-zinc-600 uppercase tracking-wider">
                  Popular 1-Tap Add
                </div>
                {SERVICES.slice(0, 3).map((srv) => (
                  <div
                    key={srv.id}
                    className="p-3 rounded-xl border border-[#e6e2da] bg-white flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-zinc-950 truncate">
                        {srv.title}
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        {srv.etaLabel} · {formatINR(srv.price)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => quickAddService(srv)}
                      className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-blue-600 text-white text-xs font-semibold shrink-0 transition-colors"
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.uid}
                className="border border-[#e6e2da] rounded-2xl p-4 space-y-3 bg-[#faf8f4]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-zinc-950">
                      {item.title}
                    </div>
                    <div className="text-xs text-zinc-500 mt-0.5">{item.variantLabel}</div>
                    {item.addonLabels.length > 0 && (
                      <div className="text-xs text-blue-600 mt-1">
                        + {item.addonLabels.join(", ")}
                      </div>
                    )}
                    {item.preferredProName && (
                      <div className="text-[11px] text-emerald-700 mt-0.5 font-medium">
                        Pro: {item.preferredProName}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.uid)}
                    className="p-1 text-zinc-400 hover:text-red-600"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-[#e6e2da]">
                  <div className="inline-flex items-center border border-[#dcd6ca] bg-white rounded-xl">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.uid, -1)}
                      aria-label="Decrease quantity"
                      className="px-2.5 py-1.5 text-zinc-600 hover:text-zinc-950 rounded-l-xl"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2.5 text-xs font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.uid, 1)}
                      aria-label="Increase quantity"
                      className="px-2.5 py-1.5 text-zinc-600 hover:text-zinc-950 rounded-r-xl"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="text-sm font-semibold tabular-nums text-zinc-950">
                    {formatINR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              </div>
            ))
          )}

          {/* Promo Nudge inside Funnel */}
          {cart.length > 0 && (
            <div className="border border-[#e6e2da] rounded-xl p-3 bg-[#faf8f4] flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-zinc-900 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-blue-600 shrink-0" strokeWidth={1.5} />
                  {promoDiscount > 0 ? (
                    <span className="text-emerald-700">
                      {normalizedPromo} applied (-{formatINR(promoDiscount)})
                    </span>
                  ) : cartSubtotal >= 999 ? (
                    <span>Eligible for ₹200 off (UC200)</span>
                  ) : (
                    <span>
                      Add {formatINR(999 - cartSubtotal)} more for ₹200 off
                    </span>
                  )}
                </div>
              </div>
              {promoDiscount === 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const code = cartSubtotal >= 999 ? "UC200" : "FIRST10";
                    setPromoCode(code);
                    showToast(`Applied ${code} to checkout`);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#e6e2da] hover:border-blue-600 text-xs font-semibold text-blue-600 shrink-0 transition-colors"
                >
                  Apply {cartSubtotal >= 999 ? "UC200" : "FIRST10"}
                </button>
              )}
              {promoDiscount > 0 && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
            </div>
          )}

          {/* UC Plus Toggle */}
          {cart.length > 0 && (
            <button
              type="button"
              onClick={() => setUcPlus(!ucPlus)}
              className="w-full text-left border border-[#e6e2da] rounded-xl p-3 bg-[#faf8f4] hover:border-zinc-400 transition-colors flex items-center justify-between gap-3"
            >
              <div>
                <div className="text-xs font-semibold text-zinc-950 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  UC Plus Membership (6 Months)
                </div>
                <div className="text-[11px] text-zinc-500 mt-0.5">
                  Save 15% instantly on all service bookings · +₹199
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded font-mono text-[11px] ${
                  ucPlus
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-[#e6e2da] text-zinc-700"
                }`}
              >
                {ucPlus ? "ACTIVE" : "ADD"}
              </span>
            </button>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] border-t border-[#e6e2da] bg-[#faf8f4] space-y-3 shrink-0">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatINR(cartSubtotal)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Promo ({normalizedPromo})</span>
                  <span className="font-mono tabular-nums">-{formatINR(promoDiscount)}</span>
                </div>
              )}
              {ucPlus && (
                <div className="flex justify-between text-emerald-700">
                  <span>UC Plus 15% discount (+₹199 plan)</span>
                  <span className="font-mono tabular-nums">-{formatINR(plusDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-semibold text-zinc-950 pt-1.5 border-t border-[#e6e2da]">
                <span>Estimated Total</span>
                <span className="font-mono tabular-nums">{formatINR(finalPreview)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              onClick={() => setCartDrawerOpen(false)}
              className="w-full py-3 rounded-xl bg-zinc-950 hover:bg-blue-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              Proceed to Checkout <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
