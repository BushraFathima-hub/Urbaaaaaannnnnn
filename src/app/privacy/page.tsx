import type { Metadata } from "next";
import { EditorialPage } from "@/components/editorial-page";

export const metadata: Metadata = {
  title: "Privacy Policy — Urban Company",
};

export default function PrivacyPage() {
  return (
    <EditorialPage
      eyebrow="Legal"
      title="Privacy Policy"
      summary="How we handle your service location, booking schedule, and contact details."
      ctaHref="/bookings"
      ctaLabel="View your bookings"
      sections={[
        {
          heading: "Location & address data",
          body: "Your selected city, locality, or optional GPS lookup is used strictly to show local service availability, accurate ETA windows, and to dispatch your assigned specialist.",
        },
        {
          heading: "Booking & verification controls",
          body: "Your phone number and 4-digit start-job OTP are shared only to coordinate arrival and verify service start at your doorstep.",
        },
        {
          heading: "Local browser storage",
          body: "Cart items, scheduled slots, and recent searches are stored locally in your browser so your booking summary persists smoothly across pages.",
        },
      ]}
    />
  );
}
