"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { X, Check, ShieldCheck, Clock, ArrowRight } from "lucide-react";
import { useBooking } from "@/context/booking-context";
import { getProById } from "@/data/catalog";
import { SchedulePicker } from "@/components/schedule-picker";
import { cn, formatINR } from "@/lib/utils";

export function ServiceBookingModal() {
  const router = useRouter();
  const {
    bookingModalService,
    setBookingModalService,
    bookingModalProId,
    addToCart,
    setCartDrawerOpen,
    selectedSlot,
    selectedDay,
  } = useBooking();

  const [variantId, setVariantId] = useState("");
  const [addonIds, setAddonIds] = useState<string[]>([]);

  useEffect(() => {
    if (bookingModalService) {
      setVariantId(bookingModalService.variants[0]?.id ?? "");
      setAddonIds([]);
    }
  }, [bookingModalService]);

  useEffect(() => {
    if (!bookingModalService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBookingModalService(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [bookingModalService, setBookingModalService]);

  if (!bookingModalService) return null;

  const service = bookingModalService;
  const activeVariant =
    service.variants.find((v) => v.id === variantId) ?? service.variants[0];
  const chosenAddons = service.addons.filter((a) => addonIds.includes(a.id));
  const unitPrice =
    service.price +
    (activeVariant?.priceDelta ?? 0) +
    chosenAddons.reduce((sum, a) => sum + a.price, 0);
  const totalDuration =
    service.durationMins + (activeVariant?.durationDeltaMins ?? 0);

  const assignedPro = getProById(bookingModalProId ?? service.leadProId);

  const toggleAddon = (id: string) => {
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleConfirm = (goToCheckout: boolean) => {
    addToCart({
      serviceId: service.id,
      slug: service.slug,
      title: service.title,
      code: service.code,
      variantId: activeVariant.id,
      variantLabel: activeVariant.label,
      addonIds: chosenAddons.map((a) => a.id),
      addonLabels: chosenAddons.map((a) => a.label),
      unitPrice,
      durationMins: totalDuration,
      quantity: 1,
      preferredProId: assignedPro?.id,
      preferredProName: assignedPro?.name,
    });
    setBookingModalService(null);
    if (goToCheckout) {
      router.push("/checkout");
    } else {
      setCartDrawerOpen(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] pb-[calc(1rem+env(safe-area-inset-bottom,0px))]"
      role="dialog"
      aria-modal="true"
      aria-label={service.title}
    >
      <div
        className="fixed inset-0 bg-zinc-950/45 backdrop-blur-xs"
        onClick={() => setBookingModalService(null)}
      />
      <div className="relative w-full max-w-lg bg-white border border-black/[0.08] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[calc(100dvh_-_2rem_-_env(safe-area-inset-top,0px)_-_env(safe-area-inset-bottom,0px))]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-200 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-emerald-700">
              {service.categoryName} · {service.etaLabel}
            </div>
            <h3 className="text-lg font-semibold tracking-tight text-zinc-950 mt-0.5">
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setBookingModalService(null)}
            aria-label="Close service booking modal"
            className="p-1.5 rounded-md hover:bg-zinc-100 text-zinc-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Configurator */}
        <div data-lenis-prevent className="min-h-0 overscroll-contain p-5 overflow-y-auto space-y-5 [-webkit-overflow-scrolling:touch]">
          {/* Variant Selection */}
          <div>
            <div className="text-sm font-semibold text-zinc-900 mb-2">
              1. Choose package
            </div>
            <div className="grid grid-cols-1 gap-2">
              {service.variants.map((v) => {
                const vPrice = service.price + v.priceDelta;
                const active = v.id === activeVariant.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantId(v.id)}
                    className={cn(
                      "w-full text-left px-3.5 py-2.5 rounded-lg border text-xs flex items-center justify-between transition-colors",
                      active
                        ? "border-zinc-950 bg-zinc-950 text-white"
                        : "border-zinc-200 bg-white hover:border-zinc-400 text-zinc-800"
                    )}
                  >
                    <span className="font-medium">{v.label}</span>
                    <span className="font-mono tabular-nums font-semibold">
                      {formatINR(vPrice)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add-ons */}
          {service.addons.length > 0 && (
            <div>
              <div className="text-sm font-semibold text-zinc-900 mb-2">
                2. Optional extras
              </div>
              <div className="space-y-2">
                {service.addons.map((addon) => {
                  const checked = addonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={cn(
                        "w-full text-left px-3.5 py-2.5 rounded-lg border text-xs flex items-start justify-between gap-3 transition-colors",
                        checked
                          ? "border-blue-600 bg-blue-50/50"
                          : "border-zinc-200 hover:border-zinc-300"
                      )}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className={cn(
                            "mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0",
                            checked
                              ? "bg-blue-600 border-blue-600 text-white"
                              : "border-zinc-300 bg-white"
                          )}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <div>
                          <div className="font-medium text-zinc-950">{addon.label}</div>
                          <div className="text-[11px] text-zinc-500 mt-0.5">{addon.note}</div>
                        </div>
                      </div>
                      <span className="font-mono tabular-nums font-semibold text-zinc-900 shrink-0">
                        +{formatINR(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Arrival Slot (Any Date & Any Time) */}
          <div>
            <div className="text-sm font-semibold text-zinc-900 mb-2.5">
              3. Pick any date &amp; time
            </div>
            <SchedulePicker compact />
          </div>

          {/* Matched Pro & Guarantee Strip */}
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <div className="font-medium text-zinc-900">
                  {assignedPro ? `Matched Pro: ${assignedPro.name}` : "Verified Specialist"}
                </div>
                <div className="text-[11px] text-zinc-500">
                  {service.warrantyDays}-day warranty · ₹{service.damageCover.toLocaleString("en-IN")} cover
                </div>
              </div>
            </div>
            <Link
              href={`/services/${service.slug}`}
              onClick={() => setBookingModalService(null)}
              className="text-blue-600 hover:underline font-medium shrink-0"
            >
              Full specs →
            </Link>
          </div>
        </div>

          {/* Sticky Footer */}
        <div className="px-5 py-4 border-t border-[#e6e2da] bg-[#faf8f4] flex items-center justify-between gap-3">
          <div>
            <div className="text-base font-semibold tabular-nums text-zinc-950">
              {formatINR(unitPrice)}
            </div>
            <div className="text-[11px] text-zinc-500 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {totalDuration} mins · {selectedDay}, {selectedSlot}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleConfirm(false)}
              className="px-4 py-2.5 rounded-xl border border-[#dcd6ca] bg-white hover:border-zinc-950 text-xs font-semibold text-zinc-900 transition-colors"
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => handleConfirm(true)}
              className="px-4 py-2.5 rounded-xl bg-zinc-950 hover:bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              Checkout <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
