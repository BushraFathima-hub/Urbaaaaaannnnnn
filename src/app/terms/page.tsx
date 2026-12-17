import type { Metadata } from "next";
import { EditorialPage } from "@/components/editorial-page";

export const metadata: Metadata = {
  title: "Terms & Conditions — Urban Company",
};

export default function TermsPage() {
  return (
    <EditorialPage
      eyebrow="Legal"
      title="Terms & Conditions"
      summary="Clear terms covering bookings, upfront rate cards, rescheduling, and service warranties."
      ctaHref="/bookings"
      ctaLabel="Manage your bookings"
      sections={[
        {
          heading: "Booking & pricing",
          body: "All listed service prices cover standard labor and included consumables as detailed on the service page. Any optional spare parts or out-of-scope work are quoted using the published Additional Service Prices rate card and require your approval before work starts.",
        },
        {
          heading: "Rescheduling & cancellations",
          body: "Bookings can be rescheduled or cancelled free of charge up to 2 hours prior to the scheduled arrival window directly from the Bookings page or via the helpline.",
        },
        {
          heading: "Service warranty",
          body: "Repairs and installations carry the warranty window stated on each service card (minimum 30 days on standard services). Warranty claims can be raised directly from your active booking record.",
        },
      ]}
    />
  );
}
