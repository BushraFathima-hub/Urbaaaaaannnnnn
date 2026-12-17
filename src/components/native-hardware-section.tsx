"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import ReadingMorphCard, {
  type ReadingScene,
  type ReadingStat,
} from "@/components/ui/reading-morph-card";
import { cn, formatINR } from "@/lib/utils";

const RO_SCENES: ReadingScene[] = [
  {
    src: "/images/srv-ro-purifier.webp",
    alt: "Native M2 Smart RO countertop water purifier in kitchen",
    objectPosition: "50% 48%",
  },
  {
    src: "/images/native-hardware.webp",
    alt: "UC Native matte obsidian water purifier and smart lock duo",
    objectPosition: "50% 46%",
  },
  {
    src: "/images/hero-home-care.webp",
    alt: "Modern Indian kitchen and home care environment",
    objectPosition: "50% 50%",
  },
];

const LOCK_SCENES: ReadingScene[] = [
  {
    src: "/images/srv-smart-lock.webp",
    alt: "Native Smart Lock Pro mounted on solid oak door",
    objectPosition: "50% 38%",
  },
  {
    src: "/images/cat-smart-home.webp",
    alt: "Native Smart Lock with 2K peephole camera and touch switch",
    objectPosition: "50% 48%",
  },
  {
    src: "/images/native-hardware.webp",
    alt: "UC Native matte obsidian smart lock hardware finish",
    objectPosition: "50% 46%",
  },
];

export function NativeHardwareSection() {
  const { addToCart, setCartDrawerOpen, showToast } = useBooking();
  const [roModel, setRoModel] = useState<"v-m2" | "v-m1">("v-m2");

  const roService = SERVICES.find((s) => s.id === "srv-native-ro");
  const lockService = SERVICES.find((s) => s.id === "srv-home-security");

  const roPrice = roModel === "v-m2" ? 15499 : 12499;
  const roModelLabel =
    roModel === "v-m2"
      ? "Native M2 (Smart App + 2-Yr Cover)"
      : "Native M1 (2-Yr Zero-Service Cover)";

  const roStats: ReadingStat[] = useMemo(
    () => [
      { value: formatINR(roPrice), label: roModel === "v-m2" ? "M2 Smart" : "M1 Model" },
      { value: "8L SS", label: "Steel Tank" },
      { value: "730 d", label: "Zero Service" },
      { value: "₹0", label: "Install", restOnly: true },
    ],
    [roPrice, roModel]
  );

  const lockStats: ReadingStat[] = useMemo(
    () => [
      { value: formatINR(18999), label: "Lock Pro" },
      { value: "0.3s", label: "Biometric" },
      { value: "3 Yr", label: "Warranty" },
      { value: "₹0", label: "Fitment", restOnly: true },
    ],
    []
  );

  const handleAddPurifier = () => {
    addToCart({
      serviceId: roService?.id ?? "srv-native-ro",
      slug: roService?.slug ?? "native-m2-smart-ro",
      title: roService?.title ?? "Native Water Purifier",
      code: roService?.code ?? "08 / NATIVE HARDWARE",
      variantId: roModel,
      variantLabel: roModelLabel,
      addonIds: [],
      addonLabels: [],
      unitPrice: roPrice,
      durationMins: roService?.durationMins ?? 60,
      quantity: 1,
      preferredProId: roService?.leadProId,
    });
    showToast(
      `Added ${roModel === "v-m2" ? "Native M2" : "Native M1"} Purifier with ₹0 install`
    );
    setCartDrawerOpen(true);
  };

  const handleAddSmartLock = () => {
    addToCart({
      serviceId: "nat-lock",
      slug: lockService?.slug ?? "home-security-locks-and-doorbells",
      title: "Native Smart Lock Pro",
      code: "NATIVE / LOCK-PRO",
      variantId: "v-lock-pro-install",
      variantLabel: "Lock Pro (Biometric + Same-day carpenter fit)",
      addonIds: [],
      addonLabels: [],
      unitPrice: 18999,
      durationMins: lockService?.durationMins ?? 75,
      quantity: 1,
      preferredProId: lockService?.leadProId,
    });
    showToast("Added Native Smart Lock Pro with ₹0 carpenter fitment");
    setCartDrawerOpen(true);
  };

  const roHeaderAction = (
    <div className="flex items-center gap-2">
      <div className="inline-flex rounded-full bg-[#f4f4f2] p-0.5 ring-1 ring-black/[0.06]">
        <button
          type="button"
          aria-pressed={roModel === "v-m2"}
          onClick={() => setRoModel("v-m2")}
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
            roModel === "v-m2"
              ? "bg-[#141416] text-white"
              : "text-zinc-600 hover:text-zinc-950"
          )}
        >
          M2
        </button>
        <button
          type="button"
          aria-pressed={roModel === "v-m1"}
          onClick={() => setRoModel("v-m1")}
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
            roModel === "v-m1"
              ? "bg-[#141416] text-white"
              : "text-zinc-600 hover:text-zinc-950"
          )}
        >
          M1
        </button>
      </div>
      <Link
        href="/services/native-m2-smart-ro"
        className="inline-flex items-center gap-1 rounded-full bg-[#f4f4f2] px-2.5 py-1 text-[11px] font-medium text-zinc-700 ring-1 ring-black/[0.06] transition-colors hover:bg-[#141416] hover:text-white"
      >
        Specs <ArrowRight className="h-3 w-3" />
      </Link>
    </div>
  );

  const lockHeaderAction = (
    <Link
      href="/services/home-security-locks-and-doorbells"
      className="inline-flex items-center gap-1 rounded-full bg-[#f4f4f2] px-3 py-1 text-[11px] font-medium text-zinc-700 ring-1 ring-black/[0.06] transition-colors hover:bg-[#141416] hover:text-white"
    >
      Specs <ArrowRight className="h-3 w-3" />
    </Link>
  );

  return (
    <section
      id="hardware-stage"
      className="scroll-mt-20 border-y border-[#e6e2da] bg-[#faf8f4] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div className="max-w-2xl">
            <h2 className="font-sans text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Native hardware &amp; helpline
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
              Thoughtfully engineered appliances with live telemetry, installed same-day by trained professionals.
            </p>
          </div>
          <Link
            href="/services?category=native"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-blue-600 transition-colors"
          >
            Explore all Native hardware <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <ReadingMorphCard
            title="Native Water Purifier"
            author={`NATIVE / ${roModel === "v-m2" ? "M2-RO" : "M1-RO"} · ₹0 Same-day install`}
            headerAction={roHeaderAction}
            synopsis="10-stage RO, UV, and alkaline purifier with an 8L stainless tank and 2-year zero-service warranty."
            stats={roStats}
            scenes={RO_SCENES}
            resumeLabel="Add · Free Install"
            onResume={handleAddPurifier}
            width="100%"
            height="540px"
            fontHref={null}
          />

          <ReadingMorphCard
            title="Native Smart Lock"
            author="NATIVE / LOCK-PRO · ₹0 Carpenter fit"
            headerAction={lockHeaderAction}
            synopsis="0.3s biometric fingerprint unlock, 2K peephole camera, NFC access, and concealed mortise fitting."
            stats={lockStats}
            scenes={LOCK_SCENES}
            resumeLabel="Add · Free Fit"
            onResume={handleAddSmartLock}
            width="100%"
            height="540px"
            fontHref={null}
          />
        </div>
      </div>
    </section>
  );
}
