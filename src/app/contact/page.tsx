import type { Metadata } from "next";
import { EditorialPage } from "@/components/editorial-page";

export const metadata: Metadata = {
  title: "Contact Desk — Urban Company",
};

export default function ContactPage() {
  return (
    <EditorialPage
      eyebrow="Support"
      title="Contact Desk"
      summary="Need help with an upcoming visit, reschedule, or warranty claim? Our customer support desk is open daily."
      ctaHref="/bookings"
      ctaLabel="Go to My Bookings"
      sections={[
        {
          heading: "Toll-free customer helpline",
          body: "Call 1800-123-4567 any day between 7:00 AM and 10:00 PM for live dispatch assistance, slot changes, or urgent post-service support.",
        },
        {
          heading: "Self-serve booking actions",
          body: "You can reschedule any confirmed booking, check your 4-digit start OTP, or initiate a 30-day warranty claim directly from the Bookings page.",
        },
      ]}
    />
  );
}
