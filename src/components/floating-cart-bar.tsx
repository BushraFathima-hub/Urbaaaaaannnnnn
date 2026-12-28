"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useBooking } from "@/context/booking-context";
import { formatINR } from "@/lib/utils";

export function FloatingCartBar() {
  const pathname = usePathname();
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartDrawerOpen,
    commandOpen,
    bookingModalService,
    setCartDrawerOpen,
    updateQuantity,
    removeFromCart,
    selectedDay,
    selectedSlot,
    toastMessage,
  } = useBooking();

  const [expanded, setExpanded] = useState(false);

  const totalMins = cart.reduce(
    (acc, item) => acc + item.durationMins * item.quantity,
    0
  );
  const showCartBar =
    cartCount > 0 &&
    pathname !== "/checkout" &&
    pathname !== "/marketplace" &&
    !/^\/services\/[^/]+/.test(pathname) &&
    !cartDrawerOpen &&
    !commandOpen &&
    !bookingModalService;

  return (
    <>
      {toastMessage && (
        <div
          className={`pointer-events-none fixed z-[70] ios-glass-dark text-white border border-zinc-800 rounded-xl px-4 py-2 text-xs flex items-center gap-2 transition-all shadow-lg ${
            pathname === "/marketplace"
              ? "top-[74px] left-1/2 -translate-x-1/2"
              : showCartBar
                ? "right-4 sm:right-6 safe-bottom-toast-bar"
                : "right-4 sm:right-6 safe-bottom-toast-dock"
          }`}
        >
          <CheckCircle2
            className="w-4 h-4 text-emerald-400 shrink-0"
            strokeWidth={1.5}
          />
          <span className="font-medium whitespace-nowrap">{toastMessage}</span>
        </div>
      )}

      {showCartBar && (
        <div className="fixed safe-bottom-cartbar right-4 sm:right-6 z-40 flex flex-col items-end gap-2">
          {expanded && (
            <div className="w-[min(360px,calc(100vw-2rem))] rounded-2xl border border-zinc-800 bg-[#141416]/95 text-white shadow-2xl backdrop-blur-xl overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white">
                    Quick Booking Bag ({cartCount})
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[11px] text-zinc-400 truncate">
                    <Clock className="h-3 w-3 shrink-0" />
                    <span>
                      {totalMins}m · {selectedDay}, {selectedSlot}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="Minimize booking bag"
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>

              <div data-lenis-prevent className="max-h-56 overflow-y-auto divide-y divide-white/10 px-4">
                {cart.map((item) => (
                  <div
                    key={item.uid}
                    className="flex items-center justify-between gap-2.5 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-medium text-white">
                        {item.title}
                      </div>
                      <div className="truncate text-[11px] text-zinc-400">
                        {formatINR(item.unitPrice)} · {item.variantLabel}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="inline-flex items-center rounded-lg bg-white/10">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.uid, -1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="p-1.5 text-zinc-300 hover:text-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-1.5 text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.uid, 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="p-1.5 text-zinc-300 hover:text-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.uid)}
                        aria-label={`Remove ${item.title}`}
                        className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-rose-400 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-white/[0.03] px-4 py-3">
                <button
                  type="button"
                  onClick={() => {
                    setExpanded(false);
                    setCartDrawerOpen(true);
                  }}
                  className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                >
                  Full Summary
                </button>
                <Link
                  href="/checkout"
                  onClick={() => setExpanded(false)}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-600 hover:bg-blue-500 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                >
                  Checkout · {formatINR(cartSubtotal)}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* Compact Non-Intrusive Bottom-Right Dock Pill */}
          <div className="ios-glass-dark text-white border border-zinc-800/90 rounded-full p-1.5 pl-2.5 flex items-center gap-2 shadow-xl">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="flex items-center gap-2 rounded-full pr-1 text-left transition-opacity hover:opacity-90"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white shrink-0">
                <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
              </span>
              <span className="text-xs font-semibold tabular-nums whitespace-nowrap">
                {cartCount} {cartCount === 1 ? "item" : "items"} ·{" "}
                <span className="text-emerald-400">{formatINR(cartSubtotal)}</span>
              </span>
              {expanded ? (
                <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
              ) : (
                <ChevronUp className="h-3.5 w-3.5 text-zinc-400" />
              )}
            </button>

            <Link
              href="/checkout"
              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors whitespace-nowrap"
            >
              Checkout <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
