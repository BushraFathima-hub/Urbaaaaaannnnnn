import { EditorialPage } from "@/components/editorial-page";

export default function CareersPage() {
  return (
    <EditorialPage
      eyebrow="Careers"
      title="Build the future of home care."
      summary="Join our engineering, design, operations, and training teams — or register as a service specialist across major cities in India."
      sections={[
        {
          heading: "Corporate & Product Teams",
          body: "We hire thoughtful builders across frontend, backend, hardware engineering (Native), marketplace operations, and partner training hubs.",
          bullets: [
            "Bengaluru, Gurugram, Mumbai & Hyderabad offices",
            "End-to-end ownership across web, mobile, and hardware",
            "Direct impact on customer trust and partner livelihoods",
          ],
        },
        {
          id: "standards",
          heading: "Partner Standards & Support",
          body: "Specialists receive structured skill certification, standardized toolkits, transparent weekly payouts, and insurance coverage.",
        },
        {
          id: "apply",
          heading: "How to apply",
          body: "Looking to work as a service professional? Use the Register as a Pro form to request an onboarding callback in your city. For product or engineering roles, write to careers@urbancompany.com.",
        },
      ]}
      ctaHref="/partner"
      ctaLabel="Register as a professional"
    />
  );
}
