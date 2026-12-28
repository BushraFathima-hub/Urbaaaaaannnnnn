"use client";

import { useRouter } from "next/navigation";
import { SERVICES } from "@/data/catalog";
import { useBooking } from "@/context/booking-context";
import TuckPileFooter, {
  type TuckColumn,
  type TuckPhoto,
} from "@/components/ui/tuck-pile-footer";

const FOOTER_PHOTOS: TuckPhoto[] = [
  {
    src: "/images/srv-ro-purifier.webp",
    alt: "Native M2 Smart RO water purifier in a bright kitchen",
    position: "50% 45%",
    href: "/services/native-m2-smart-ro",
    cta: "Native M2 RO",
  },
  {
    src: "/images/srv-salon-facial-treatment.webp",
    alt: "At-home clinical facial ritual with sealed monodose kits",
    position: "50% 35%",
    href: "/services/clinical-hydra-facial-salon",
    cta: "Clinical Facial",
  },
  {
    src: "/images/srv-smart-lock.webp",
    alt: "Native Smart Lock Pro mounted on a solid oak door",
    position: "50% 38%",
    href: "/services/home-security-locks-and-doorbells",
    cta: "Smart Lock",
  },
  {
    src: "/images/srv-deep-clean.webp",
    alt: "Machine-assisted deep home cleaning service",
    position: "50% 50%",
    href: "/services/full-home-deep-cleaning",
    cta: "Deep Cleaning",
  },
];

const FOOTER_COLUMNS: TuckColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Investor relations", href: "/investor-relations" },
      { label: "Terms & conditions", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Anti-discrimination policy", href: "/anti-discrimination" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "For customers",
    links: [
      { label: "UC reviews", href: "/reviews" },
      { label: "Categories near you", href: "/categories" },
      { label: "All services", href: "/services", badge: String(SERVICES.length) },
      { label: "InstaHelp (15 min)", href: "/instahelp" },
      { label: "Native hardware", href: "/native" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "For professionals",
    links: [
      { label: "Register as a professional", href: "/partner" },
      { label: "My bookings", href: "/bookings" },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/urban-company-formerly-urbanclap/id1032480595",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.urbanclap.urbanclap",
      },
      { label: "Instagram", href: "https://www.instagram.com/urbancompany/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/urbancompany/" },
    ],
  },
];

export function Footer() {
  const router = useRouter();
  const { showToast } = useBooking();

  const handleStickerClick = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("care@urbancompany.com").catch(() => {});
    }
    showToast("Support email copied: care@urbancompany.com");
    router.push("/contact");
  };

  return (
    <TuckPileFooter
      brandName="Urban Company"
      headline={["Precision care,", "at your doorstep."]}
      intro="From clinical salon rituals, laser hair reduction, and InstaHelp to inverter AC servicing and Native smart hardware. Every visit is backed by fixed upfront rates, background-verified specialists, and a 30-day warranty. Helpline open daily 7 AM to 10 PM."
      photos={FOOTER_PHOTOS}
      note={[
        "UC Helpline",
        "7 AM to 10 PM daily",
        "1800-123-4567",
        "Tap for support desk",
      ]}
      noteHref="/contact"
      noteCta="Contact Desk"
      sketchHref="/about#standards"
      sketchCta="Visit Protocol"
      email="care@urbancompany.com"
      onStickerClick={handleStickerClick}
      columns={FOOTER_COLUMNS}
      tagline={["Fixed upfront rates.", "Verified professionals.", "30-day warranty."]}
      height="600px"
    />
  );
}
