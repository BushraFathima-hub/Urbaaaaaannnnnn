import { EditorialPage } from "@/components/editorial-page";

export default function PrivacyPage() {
  return (
    <EditorialPage
      eyebrow="Legal · Privacy Policy"
      title="Privacy Policy"
      summary="How Urban Company handles your location, booking details, contact numbers, and local browser storage."
      sections={[
        {
          heading: "Data Used for Dispatch",
          body: "Your selected city, address, contact number, and arrival slot are used solely to schedule your booking and issue your Start-Job OTP.",
        },
        {
          heading: "Local Browser Storage",
          body: "In this web experience, cart items, chosen city, and confirmed booking previews are stored locally in your browser via localStorage and can be cleared at any time.",
        },
        {
          heading: "Contact for Privacy Requests",
          body: "Write to privacy@urbancompany.com for questions about data handling or deletion requests.",
        },
      ]}
      ctaHref="/contact"
      ctaLabel="Contact support desk"
    />
  );
}
