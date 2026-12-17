import type { Metadata } from "next";
import { EditorialPage } from "@/components/editorial-page";

export const metadata: Metadata = {
  title: "About Us & Service Standards — Urban Company",
};

export default function AboutPage() {
  return (
    <EditorialPage
      eyebrow="Company"
      title="Precision home services, built on clear standards."
      summary="We connect households across India with background-verified specialists and engineered smart home hardware at fixed, transparent rates."
      sections={[
        {
          heading: "Who we are",
          body: "From salon rituals and machine-assisted deep cleaning to inverter AC servicing and Native hardware installation, every visit is standardized around predictable arrival windows, sealed consumables, and upfront rate cards.",
        },
        {
          id: "standards",
          heading: "Service standards",
          body: "Every professional completes multi-stage skill certification and police background verification before joining the platform.",
          bullets: [
            "4-digit start-job OTP so work begins only with your confirmation.",
            "30-day unconditional repair warranty (and up to 180–730 days on Native hardware).",
            "₹10,000 damage cover and standardized field kits for every visit.",
          ],
        },
      ]}
    />
  );
}
