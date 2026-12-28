import { EditorialPage } from "@/components/editorial-page";

export default function InvestorRelationsPage() {
  return (
    <EditorialPage
      eyebrow="Corporate · Investor Relations"
      title="Investor Relations"
      summary="Financial disclosures, governance policies, board updates, and shareholder information for Urban Company."
      sections={[
        {
          heading: "Business Overview",
          body: "Urban Company operates a full-stack home services marketplace spanning beauty, wellness, cleaning, appliance repair, home maintenance, InstaHelp, and proprietary Native smart hardware.",
          bullets: [
            "Standardized pricing, training, and fulfillment across major metro hubs",
            "Growing direct-to-consumer Native hardware line (RO purifiers, smart locks, ACs)",
            "Long-term focus on unit economics, partner earnings, and service repeat rates",
          ],
        },
        {
          heading: "Governance & Disclosures",
          body: "Key policies and shareholder charters are published openly to keep reporting transparent and accessible.",
          bullets: [
            "Code of Conduct & Whistleblower Charter",
            "Anti-Discrimination & Partner Safety Standards",
            "Annual Reports & Quarterly Shareholder Letters (available upon request)",
          ],
        },
        {
          heading: "Investor Contact",
          body: "Institutional investors and analysts may reach our Investor Relations desk at investors@urbancompany.com for public filings and earnings schedules.",
        },
      ]}
      ctaHref="/about"
      ctaLabel="Read about Urban Company"
    />
  );
}
