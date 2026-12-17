"use client";

import dynamic from "next/dynamic";
import { useBooking } from "@/context/booking-context";

const CommandPalette = dynamic(
  () => import("@/components/command-palette").then((module) => module.CommandPalette),
  { ssr: false }
);
const ServiceBookingModal = dynamic(
  () => import("@/components/service-booking-modal").then((module) => module.ServiceBookingModal),
  { ssr: false }
);
const CartDrawer = dynamic(
  () => import("@/components/cart-drawer").then((module) => module.CartDrawer),
  { ssr: false }
);

/** Load the larger interactive overlays only when the customer opens them. */
export function GlobalOverlays() {
  const { commandOpen, bookingModalService, cartDrawerOpen } = useBooking();

  return (
    <>
      {commandOpen ? <CommandPalette /> : null}
      {bookingModalService ? <ServiceBookingModal /> : null}
      {cartDrawerOpen ? <CartDrawer /> : null}
    </>
  );
}
