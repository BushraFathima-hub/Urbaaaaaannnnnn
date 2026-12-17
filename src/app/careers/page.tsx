import type { Metadata } from "next";
import { EditorialPage } from "@/components/editorial-page";

export const metadata: Metadata = {
  title: "Careers & Partner Standards — Urban Company",
};

export default function CareersPage() {
  return (
    <EditorialPage
      eyebrow="Careers & Partners"
      title="Build with us or join as a verified specialist."
      summary="We partner with skilled technicians, stylists, and engineers who take pride in thoughtful home care."
      ctaHref="/pros/pro-rajesh"
      ctaLabel="Meet our verified specialists"
      sections={[
        {
          id: "apply",
          heading: "Register as a professional",
          body: "Independent salon stylists, HVAC engineers, electricians, plumbers, carpenters, and deep-cleaning specialists can apply through our city onboarding centers in Bengaluru, Mumbai, Delhi NCR, Hyderabad, and Pune.",
        },
        {
          id: "standards",
          heading: "Partner standards & certification",
          body: "Every partner completes technical evaluation and receives standardized equipment kits before accepting customer visits.",
          bullets: [
            "Police and identity background verification prior to activation.",
            "Hands-on skill certification (NSDC / trade-specific assessment).",
            "Transparent payouts, zero hidden deductions, and tool-kit support.",
          ],
        },
      ]}
    />
  );
}
