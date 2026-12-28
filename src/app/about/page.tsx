import { EditorialPage } from "@/components/editorial-page";

export default function AboutPage() {
  return (
    <EditorialPage
      eyebrow="About Urban Company"
      title="Home services, delivered with care."
      summary="We connect households across India with background-verified specialists for salon rituals, deep cleaning, appliance repair, InstaHelp, and Native smart hardware — backed by fixed upfront pricing."
      sections={[
        {
          heading: "Why we built a standardized platform",
          body: "Booking help at home used to mean guessing prices, waiting without updates, and inconsistent workmanship. Urban Company replaces that uncertainty with trained specialists, clear checklists, and fixed rate cards.",
        },
        {
          id: "standards",
          heading: "Service Standards & Safety Protocol",
          body: "Every visit follows a documented quality checklist before the specialist leaves your doorstep.",
          bullets: [
            "Identity, address, and background verification for every professional",
            "Sealed single-use monodose kits for salon and dermal treatments",
            "Written rate cards shared before replacing any spare part",
            "Start-Job OTP check and 30-day warranty re-visit cover",
          ],
        },
      ]}
      ctaHref="/services"
      ctaLabel="Explore all services"
    />
  );
}
