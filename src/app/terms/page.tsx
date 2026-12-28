import { EditorialPage } from "@/components/editorial-page";

export default function TermsPage() {
  return (
    <EditorialPage
      eyebrow="Legal · Terms & Conditions"
      title="Terms & Conditions"
      summary="Clear, readable terms covering service bookings, fixed rate cards, cancellations, warranty cover, and Native hardware purchases."
      sections={[
        {
          heading: "Bookings & Pricing",
          body: "Listed prices cover standard service scope and technician visit charges. Any optional spare parts or extensions follow fixed rate cards approved by you prior to work.",
        },
        {
          heading: "Rescheduling & Cancellations",
          body: "You may reschedule or cancel free of charge up to 2 hours before your confirmed arrival slot from My Bookings.",
        },
        {
          heading: "Service Warranty & Damage Cover",
          body: "Eligible repair and maintenance bookings include a warranty period listed on the service page along with up to ₹10,000 damage protection during active visits.",
        },
      ]}
      ctaHref="/services"
      ctaLabel="Back to services"
    />
  );
}
