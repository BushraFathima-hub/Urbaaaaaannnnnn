"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CheckCircle2, ShoppingBag, Clock } from "lucide-react";
import { useBooking } from "@/context/booking-context";
import { formatINR } from "@/lib/utils";

export function FloatingCartBar() {
  const pathname = usePathname();
  const {
    cart,
    cartCount,
    cartSubtotal,
    setCartDrawerOpen,
    selectedDay,
    selectedSlot,
    toastMessage,
  } = useBooking();

  const totalMins = cart.reduce((acc, item) => acc + item.durationMins * item.quantity, 0);
  const showCartBar = cartCount > 0 && pathname !== "/checkout" && !/^\/services\/[^/]+/.test(pathname);

  return (
    <>
      {toastMessage && (
        <div
          className={`fixed left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-5 z-50 ios-glass-dark text-white border border-zinc-800 rounded-xl px-4 py-2.5 text-xs flex items-center gap-2.5 transition-all ${
            showCartBar ? "safe-bottom-toast-bar" : "safe-bottom-toast-dock"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" strokeWidth={1.5} />
          <span className="font-medium whitespace-nowrap">{toastMessage}</span>
        </div>
      )}

      {showCartBar && (
        <div className="fixed safe-bottom-cartbar left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-lg">
          <div className="ios-glass-dark text-white border border-zinc-800/90 rounded-xl px-3.5 py-2 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-4 h-4 text-blue-400" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap">
                  <span className="tabular-nums">
                    {cartCount} {cartCount === 1 ? "item" : "items"}
                  </span>
                  <span className="text-zinc-500">·</span>
                  <span className="tabular-nums text-emerald-400">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <div className="text-[11px] text-zinc-400 flex items-center gap-1 truncate">
                  <Clock className="w-3 h-3 shrink-0" strokeWidth={1.5} />
                  <span className="truncate">
                    {totalMins}m · {selectedDay}, {selectedSlot}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setCartDrawerOpen(true)}
                className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white transition-colors"
              >
                Review
              </button>
              <Link
                href="/checkout"
                className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors whitespace-nowrap"
              >
                Checkout <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
