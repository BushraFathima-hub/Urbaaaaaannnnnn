import { EditorialPage } from "@/components/editorial-page";

export default function AntiDiscriminationPage() {
  return (
    <EditorialPage
      eyebrow="Policy · Fair & Inclusive Platform"
      title="Anti-Discrimination Policy"
      summary="Urban Company treats every customer and service professional with equal respect, safety, and fairness."
      sections={[
        {
          heading: "Zero Tolerance for Discrimination",
          body: "Neither customers nor professionals may discriminate on the basis of religion, caste, gender, disability, age, marital status, nationality, or background.",
          bullets: [
            "Equal access to all bookings and services across every city",
            "Respectful conduct expected from both households and visiting specialists",
            "Clear escalation path if any safety or dignity concern arises",
          ],
        },
        {
          heading: "Reporting a Concern",
          body: "Call our helpline at 1800-123-4567 (7 AM – 10 PM daily) or email care@urbancompany.com. Reported incidents are reviewed promptly and confidentially.",
        },
      ]}
      ctaHref="/contact"
      ctaLabel="Reach our support desk"
    />
  );
}
