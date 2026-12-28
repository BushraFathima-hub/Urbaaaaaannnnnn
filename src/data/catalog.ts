import { MISSING_UC_SERVICES } from "./uc-additions";

export interface ServiceVariant {
  id: string;
  label: string;
  priceDelta: number;
  durationDeltaMins: number;
}

export interface ServiceAddon {
  id: string;
  label: string;
  price: number;
  note: string;
}

export interface RateCardItem {
  item: string;
  price: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  originalPrice?: number;
  durationMins: number;
  etaLabel: string;
  rating: number;
  reviewCount: number;
  warrantyDays: number;
  damageCover: number;
  bestseller?: boolean;
  isNew?: boolean;
  image?: string;
  checklist: string[];
  excluded: string[];
  variants: ServiceVariant[];
  addons: ServiceAddon[];
  rateCard: RateCardItem[];
  leadProId: string;
}

export interface CategoryMeta {
  slug: string;
  code: string;
  name: string;
  shortDesc: string;
  startingPrice: number;
  etaLabel: string;
  activeProsCount: number;
  hasNew?: boolean;
}

export interface ProReview {
  id: string;
  author: string;
  locality: string;
  date: string;
  rating: number;
  serviceName: string;
  comment: string;
}

export interface ProProfile {
  id: string;
  badgeId: string;
  name: string;
  initials: string;
  role: string;
  categorySlug: string;
  city: string;
  locality: string;
  experienceYears: number;
  completedJobs: number;
  rating: number;
  onTimeRate: number;
  repeatRate: number;
  responseEtaMins: number;
  backgroundVerified: boolean;
  certifications: string[];
  equipmentKit: string[];
  specialties: string[];
  bio: string;
  slots: { day: string; times: string[] }[];
  reviews: ProReview[];
}

export interface NativeProduct {
  id: string;
  slug: string;
  code: string;
  name: string;
  tagline: string;
  price: number;
  warrantyYears: number;
  specs: string[];
}

export const CITIES = [
  { city: "Bengaluru", locality: "Indiranagar", prosNearby: 18, avgEta: "28 min" },
  { city: "Mumbai", locality: "Bandra West", prosNearby: 24, avgEta: "32 min" },
  { city: "Delhi NCR", locality: "Gurugram Phase 4", prosNearby: 21, avgEta: "35 min" },
  { city: "Hyderabad", locality: "Jubilee Hills", prosNearby: 15, avgEta: "30 min" },
  { city: "Pune", locality: "Koregaon Park", prosNearby: 12, avgEta: "26 min" },
] as const;

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "womens-salon",
    code: "01 / WOMEN'S SALON",
    name: "Women's Salon & Spa",
    shortDesc: "Monodose clinical facials, Rica waxing, manicure, pedicure & aromatherapy spa.",
    startingPrice: 499,
    etaLabel: "40 min ETA",
    activeProsCount: 54,
  },
  {
    slug: "womens-spa",
    code: "01 / WOMEN'S SPA",
    name: "Spa for Women",
    shortDesc: "Restorative Swedish and deep-tissue massage rituals, delivered at home.",
    startingPrice: 1319,
    etaLabel: "40 min ETA",
    activeProsCount: 32,
  },
  {
    slug: "mens-salon",
    code: "02 / MEN'S SALON",
    name: "Men's Salon & Massage",
    shortDesc: "Precision haircuts, beard styling, scalp champi & deep-tissue sports massage.",
    startingPrice: 399,
    etaLabel: "30 min ETA",
    activeProsCount: 41,
  },
  {
    slug: "cleaning-pest",
    code: "03 / CLEANING & PEST",
    name: "Cleaning & Pest Control",
    shortDesc: "Full home deep clean, water tank cleaning, bathroom restoration & pest-proofing.",
    startingPrice: 499,
    etaLabel: "Today 4:30 PM",
    activeProsCount: 48,
    hasNew: true,
  },
  {
    slug: "wall-makeover",
    code: "04 / WALL MAKEOVER",
    name: "Wall Makeover",
    shortDesc: "Fluted oak panels, textured stone finishes, acoustic panels & designer wallpaper.",
    startingPrice: 999,
    etaLabel: "Next-day visit",
    activeProsCount: 22,
  },
  {
    slug: "painting-upgrade",
    code: "05 / PAINTING & UPGRADE",
    name: "Painting & Upgrade",
    shortDesc: "Laser wall audit, dust-free repainting, terrace & wall waterproofing treatments.",
    startingPrice: 299,
    etaLabel: "Next-day audit",
    activeProsCount: 27,
    hasNew: true,
  },
  {
    slug: "appliances",
    code: "06 / AC & APPLIANCES",
    name: "AC & Appliance Repair",
    shortDesc: "Foam-jet AC service, washer repair, RO purifier servicing & solar panel care.",
    startingPrice: 249,
    etaLabel: "35 min ETA",
    activeProsCount: 52,
    hasNew: true,
  },
  {
    slug: "trades",
    code: "07 / TRADES & SMART HOME",
    name: "Electrician, Plumber & Carpenter",
    shortDesc: "Fixed-rate trades, smart home automation, CCTV installation & home security.",
    startingPrice: 199,
    etaLabel: "25 min ETA",
    activeProsCount: 68,
    hasNew: true,
  },
  {
    slug: "native",
    code: "08 / NATIVE HARDWARE",
    name: "UC Native Smart Hardware",
    shortDesc: "Smart water care, secure entry, and connected home controls.",
    startingPrice: 12499,
    etaLabel: "Same-day install",
    activeProsCount: 14,
  },
  {
    slug: "instahelp",
    code: "09 / INSTAHELP",
    name: "InstaHelp House Help",
    shortDesc: "Trained domestic helpers in 15 min for chores, dishes, and laundry.",
    startingPrice: 179,
    etaLabel: "15 min ETA",
    activeProsCount: 64,
    hasNew: true,
  },
  {
    slug: "laser-clinic",
    code: "10 / LASER CLINIC",
    name: "Laser Hair Reduction & Skin",
    shortDesc: "Dermatologist-guided diode laser and clinical skin rituals at home.",
    startingPrice: 499,
    etaLabel: "Same-day slot",
    activeProsCount: 19,
    hasNew: true,
  },
];

export const PROS: ProProfile[] = [
  {
    id: "pro-rajesh",
    badgeId: "UC-PRO-4108",
    name: "Rajesh Nair",
    initials: "RN",
    role: "Lead HVAC, RO & Solar Engineer",
    categorySlug: "appliances",
    city: "Bengaluru",
    locality: "Indiranagar",
    experienceYears: 8,
    completedJobs: 3420,
    rating: 4.96,
    onTimeRate: 99.2,
    repeatRate: 64,
    responseEtaMins: 28,
    backgroundVerified: true,
    certifications: ["NSDC HVAC Level 4", "Inverter PCB & RO Telemetry", "Rooftop Solar Care"],
    equipmentKit: [
      "120-bar adjustable Foam-Jet washer",
      "Waterproof 360° AC catch jacket",
      "Digital TDS & manifold pressure gauge",
      "Deionized soft-bristle solar wash kit",
    ],
    specialties: ["Inverter Split AC", "RO Purifier Care", "Solar Panel Maintenance"],
    bio: "8 years specializing in inverter HVAC thermodynamics, smart RO calibration, and rooftop solar array maintenance.",
    slots: [
      { day: "Today", times: ["4:30 PM", "6:00 PM", "7:30 PM"] },
      { day: "Tomorrow", times: ["9:00 AM", "11:00 AM", "2:00 PM", "4:30 PM"] },
    ],
    reviews: [
      {
        id: "rev-1",
        author: "Siddharth Rao",
        locality: "HAL 2nd Stage",
        date: "2 days ago",
        rating: 5,
        serviceName: "Foam-Jet AC Service (2 Units)",
        comment: "Used a full drop-cloth and pressure jacket — zero splashes on the teak wall. Cooling airflow rose immediately.",
      },
      {
        id: "rev-2",
        author: "Meera Krishnan",
        locality: "Domlur",
        date: "1 week ago",
        rating: 5,
        serviceName: "RO Water Purifier Service",
        comment: "Measured inlet vs outlet TDS on a digital meter and replaced genuine sediment + carbon cartridges cleanly.",
      },
    ],
  },
  {
    id: "pro-ananya",
    badgeId: "UC-PRO-7721",
    name: "Ananya Sharma",
    initials: "AS",
    role: "Senior Clinical Aesthetician",
    categorySlug: "womens-salon",
    city: "Bengaluru",
    locality: "Koramangala & Indiranagar",
    experienceYears: 6,
    completedJobs: 1890,
    rating: 4.97,
    onTimeRate: 98.8,
    repeatRate: 78,
    responseEtaMins: 35,
    backgroundVerified: true,
    certifications: ["CIDESCO Dermal Care", "Hospital-Grade Sterile Protocol", "O3+ & Elysian Master"],
    equipmentKit: [
      "Sealed monodose product sachets",
      "UV-C sterilized stainless instruments",
      "Disposable bed drape & microfiber linens",
      "Portable LED dermal steamer",
    ],
    specialties: ["Hydra-Peptide Facials", "Rica Roll-On Waxing", "Crystal Spa Pedicure"],
    bio: "CIDESCO-trained aesthetician delivering clinical-grade skin rituals at home using sealed single-use monodose kits.",
    slots: [
      { day: "Today", times: ["5:00 PM", "7:00 PM"] },
      { day: "Tomorrow", times: ["10:00 AM", "12:30 PM", "3:30 PM", "6:00 PM"] },
    ],
    reviews: [
      {
        id: "rev-3",
        author: "Kavya Menon",
        locality: "Indiranagar 100ft Rd",
        date: "3 days ago",
        rating: 5,
        serviceName: "Clinical Glow Facial + Waxing",
        comment: "Punctual to the minute, opened every sealed sachet in front of me, and left the room spotless.",
      },
    ],
  },
  {
    id: "pro-vikram",
    badgeId: "UC-PRO-2049",
    name: "Vikram Deshmukh",
    initials: "VD",
    role: "Master Hygiene, Tank & Waterproofing Lead",
    categorySlug: "cleaning-pest",
    city: "Bengaluru",
    locality: "Central & East Bengaluru",
    experienceYears: 7,
    completedJobs: 2610,
    rating: 4.93,
    onTimeRate: 97.9,
    repeatRate: 59,
    responseEtaMins: 40,
    backgroundVerified: true,
    certifications: ["BICS Commercial Hygiene", "Food-Grade Tank Sanitization", "Epoxy Grout & Seal"],
    equipmentKit: [
      "Rotary floor single-disc scrubber",
      "Submersible sludge pump & UV tank sterilizer",
      "140°C dry steam sanitizing unit",
      "Moisture thermal camera & epoxy applicator",
    ],
    specialties: ["Water Tank Cleaning", "Bathroom Restoration", "Pest-Proofing & Waterproofing"],
    bio: "Leads mechanized cleaning, tank sanitization, epoxy bathroom restoration, and non-toxic pest-proofing crews.",
    slots: [
      { day: "Today", times: ["4:30 PM"] },
      { day: "Tomorrow", times: ["9:00 AM", "1:00 PM", "4:00 PM"] },
    ],
    reviews: [
      {
        id: "rev-4",
        author: "Rohan Verma",
        locality: "Ulsoor",
        date: "5 days ago",
        rating: 5,
        serviceName: "Bathroom Restoration + Grout Resealing",
        comment: "Removed blackened shower grout and applied waterproof epoxy sealant cleanly in 2 hours.",
      },
    ],
  },
  {
    id: "pro-imran",
    badgeId: "UC-PRO-5390",
    name: "Imran Qureshi",
    initials: "IQ",
    role: "Master Electrician & Smart Home Architect",
    categorySlug: "trades",
    city: "Bengaluru",
    locality: "Indiranagar & MG Road",
    experienceYears: 10,
    completedJobs: 4890,
    rating: 4.95,
    onTimeRate: 99.5,
    repeatRate: 71,
    responseEtaMins: 22,
    backgroundVerified: true,
    certifications: ["Class-A Wireman License", "Matter / Zigbee Smart Home Spec", "IP CCTV & Biometric Locks"],
    equipmentKit: [
      "Fluke digital multimeter & earth tester",
      "Matter/Wi-Fi relay & switchboard programmer",
      "PoE network & CCTV signal analyzer",
      "Precision mortise lock jig & insulated VDE kit",
    ],
    specialties: ["Smart Home Automation", "CCTV Setup", "Biometric Door Locks"],
    bio: "10-year Class-A electrician and certified smart-home installer configuring Matter switches, PoE CCTV, and biometric locks.",
    slots: [
      { day: "Today", times: ["4:00 PM", "5:30 PM", "7:00 PM", "8:30 PM"] },
      { day: "Tomorrow", times: ["8:30 AM", "10:30 AM", "1:30 PM", "4:00 PM"] },
    ],
    reviews: [
      {
        id: "rev-5",
        author: "Arjun Kapoor",
        locality: "CV Raman Nagar",
        date: "Yesterday",
        rating: 5,
        serviceName: "Smart Home Switch & Sensor Setup",
        comment: "Retrofitted 3 existing switchboards with smart relays in 45 minutes and paired everything to Apple Home & Alexa.",
      },
    ],
  },
];

const ADDED_SERVICES: ServiceItem[] = [
  {
    id: "srv-wall-floor-grouting",
    slug: "wall-and-floor-grouting",
    categorySlug: "wall-makeover",
    title: "Wall & Floor Grouting",
    subtitle: "Tile regrouting and sealing for bathrooms and floors.",
    description: "Restore tile joints with careful grout removal, fresh application, and a clean sealed finish.",
    price: 499,
    durationMins: 90,
  },
  {
    id: "srv-ikea-furniture-assembly",
    slug: "ikea-furniture-assembly",
    categorySlug: "trades",
    title: "IKEA Furniture Assembly",
    subtitle: "Professional assembly for flat-pack furniture.",
    description: "A trained home professional assembles flat-pack furniture and checks that fittings are secure.",
    price: 399,
    durationMins: 60,
  },
  {
    id: "srv-japanese-facial",
    slug: "japanese-facial-ritual",
    categorySlug: "womens-salon",
    title: "Japanese Facial",
    subtitle: "A soothing Japanese-inspired facial ritual at home.",
    description: "A gentle cleansing and hydration focused facial with a calming mask and finishing care.",
    price: 1499,
    durationMins: 60,
  },
  {
    id: "srv-womens-pedicure",
    slug: "pedicure-for-women",
    categorySlug: "womens-salon",
    title: "Pedicure for Women",
    subtitle: "A relaxing foot-care ritual with professional tools.",
    description: "A complete at-home pedicure with soak, nail and cuticle care, exfoliation, and moisturising finish.",
    price: 499,
    durationMins: 60,
  },
  {
    id: "srv-forest-essentials-facial",
    slug: "forest-essentials-facial",
    categorySlug: "womens-salon",
    title: "Forest Essentials Facial",
    subtitle: "A botanical facial using Forest Essentials products.",
    description: "A product-led facial ritual with cleansing, massage, and mask using Forest Essentials skincare.",
    price: 2499,
    durationMins: 60,
  },
  {
    id: "srv-aroma-magic-facial",
    slug: "aroma-magic-instant-glow-facial",
    categorySlug: "womens-salon",
    title: "Aroma Magic Instant Glow Facial",
    subtitle: "A brightening facial with Aroma Magic products.",
    description: "An at-home facial ritual focused on cleansing, hydration, and a fresh-looking glow.",
    price: 1299,
    durationMins: 60,
  },
  {
    id: "srv-native-air-conditioner",
    slug: "native-air-conditioner",
    categorySlug: "native",
    title: "Native Air Conditioner",
    subtitle: "Explore Native air conditioning with expert installation.",
    description: "A Native air conditioner with professional installation and a setup walkthrough.",
    price: 32999,
    durationMins: 120,
  },
  {
    id: "srv-car-cleaning",
    slug: "car-cleaning",
    categorySlug: "cleaning-pest",
    title: "Car Cleaning",
    subtitle: "Interior and exterior car cleaning at your home.",
    description: "A convenient car-cleaning visit covering the cabin, touch points, mats, and exterior wash.",
    price: 499,
    durationMins: 90,
  },
  {
    id: "srv-living-bedroom-cleaning",
    slug: "living-and-bedroom-cleaning",
    categorySlug: "cleaning-pest",
    title: "Living & Bedroom Cleaning",
    subtitle: "A focused clean for living rooms and bedrooms.",
    description: "Dusting, floor care, and surface cleaning for living and bedroom spaces.",
    price: 799,
    durationMins: 90,
  },
  {
    id: "srv-stove-service-repair",
    slug: "stove-service-and-repair",
    categorySlug: "appliances",
    title: "Stove Service & Repair",
    subtitle: "Diagnosis and repair for common stove issues.",
    description: "A technician inspects your stove, explains the issue, and shares a repair estimate before work begins.",
    price: 249,
    durationMins: 45,
  },
  {
    id: "srv-laptop-repair",
    slug: "laptop-repair",
    categorySlug: "trades",
    title: "Laptop Repair",
    subtitle: "In-home laptop diagnosis and repair support.",
    description: "A technician diagnoses common hardware and software issues and confirms the repair plan with you.",
    price: 299,
    durationMins: 60,
  },
  {
    id: "srv-hair-studio-women",
    slug: "hair-studio-for-women",
    categorySlug: "womens-salon",
    title: "Hair Studio for Women",
    subtitle: "At-home hair styling and care by a salon professional.",
    description: "Choose a styling or care service and have a trained salon professional visit your home.",
    price: 499,
    durationMins: 60,
  },
  {
    id: "srv-sofa-cleaning",
    slug: "sofa-cleaning",
    categorySlug: "cleaning-pest",
    title: "Sofa Cleaning",
    subtitle: "Fabric-safe deep cleaning for upholstered sofas.",
    description: "A professional upholstery clean lifts everyday dust and marks from your sofa using suitable equipment.",
    price: 599,
    durationMins: 90,
  },
  {
    id: "srv-mens-haircut",
    slug: "haircut-for-men",
    categorySlug: "mens-salon",
    title: "Haircut for Men",
    subtitle: "A precision haircut at home, finished to your preference.",
    description: "Consultation, haircut, and tidy finish from a trained men's grooming professional.",
    price: 259,
    durationMins: 30,
  },
  {
    id: "srv-mens-haircut-luxe",
    slug: "haircut-for-men-luxe",
    categorySlug: "mens-salon",
    title: "Haircut for Men · Luxe",
    subtitle: "A premium haircut experience with an extended finish.",
    description: "A detailed cut and styling session with an extended consultation and finishing care.",
    price: 459,
    durationMins: 45,
  },
  {
    id: "srv-beard-trimming-styling",
    slug: "beard-trimming-and-styling",
    categorySlug: "mens-salon",
    title: "Beard Trimming & Styling",
    subtitle: "Shape, trim, and finish your beard at home.",
    description: "A beard consultation followed by a precise trim, outline, and styling finish.",
    price: 199,
    durationMins: 25,
  },
  {
    id: "srv-grooming-essentials",
    slug: "grooming-essentials",
    categorySlug: "mens-salon",
    title: "Grooming Essentials",
    subtitle: "A convenient at-home men's grooming combination.",
    description: "A coordinated grooming session combining essential haircut and beard-care steps.",
    price: 758,
    durationMins: 45,
  },
  {
    id: "srv-mens-abhyangam-massage",
    slug: "abhyangam-full-body-stress-relief-massage",
    categorySlug: "mens-salon",
    title: "Abhyangam Full Body Stress Relief Massage",
    subtitle: "A 60-minute full-body Abhyangam massage.",
    description: "A traditional full-body oil massage focused on relaxation and easing everyday tension.",
    price: 1329,
    durationMins: 60,
  },
  {
    id: "srv-mens-vedic-signature-massage",
    slug: "vedic-signature-full-body-pain-relief-massage",
    categorySlug: "mens-salon",
    title: "Vedic Signature Full Body Pain Relief Massage",
    subtitle: "A 60-minute full-body massage with focused pressure.",
    description: "A signature full-body massage with pressure tailored to areas of muscle tightness and discomfort.",
    price: 1429,
    durationMins: 60,
  },
  {
    id: "srv-full-home-by-room-cleaning",
    slug: "full-home-by-room-cleaning",
    categorySlug: "cleaning-pest",
    title: "Full Home / By Room Cleaning",
    subtitle: "Book a full-home clean or select rooms individually.",
    description: "Flexible home cleaning for the whole home or selected rooms, with the scope agreed before the visit.",
    price: 999,
    durationMins: 120,
  },
].map((seed): ServiceItem => {
  const category = CATEGORIES.find((item) => item.slug === seed.categorySlug)!;
  const leadProId =
    seed.categorySlug === "womens-salon" || seed.categorySlug === "womens-spa" || seed.categorySlug === "mens-salon"
      ? "pro-ananya"
      : seed.categorySlug === "cleaning-pest" || seed.categorySlug === "wall-makeover" || seed.categorySlug === "painting-upgrade"
        ? "pro-vikram"
        : seed.categorySlug === "appliances"
          ? "pro-rajesh"
          : seed.categorySlug === "trades"
            ? "pro-imran"
            : "pro-rajesh";
  return {
    ...seed,
    categoryName: category.name,
    code: category.code,
    etaLabel: category.etaLabel,
    rating: 4.85,
    reviewCount: 0,
    warrantyDays: 0,
    damageCover: 10000,
    checklist: ["Confirm the service scope with your professional", "Work begins after you approve the plan", "Your space is left tidy after the visit"],
    excluded: ["Materials or replacement parts not listed in the booking"],
    variants: [{ id: `${seed.id}-standard`, label: seed.title, priceDelta: 0, durationDeltaMins: 0 }],
    addons: [],
    rateCard: [{ item: seed.title, price: `₹${seed.price.toLocaleString("en-IN")}` }],
    leadProId,
  };
});

export const SERVICES: ServiceItem[] = [
  // 01. WOMEN'S SALON & SPA
  {
    id: "srv-salon-clinical",
    slug: "clinical-hydra-facial-salon",
    categorySlug: "womens-salon",
    categoryName: "Women's Salon & Spa",
    code: "01 / WOMEN'S SALON",
    title: "Clinical Glow Facial & Salon",
    subtitle: "Monodose O3+ / Elysian facials, UV-sterilized tools & zero-mess drape.",
    description:
      "Hospital-grade hygiene salon session at home. Every cream, wax cartridge, and sponge is sealed in a single-use sachet opened at your doorstep.",
    price: 1199,
    originalPrice: 1499,
    durationMins: 70,
    etaLabel: "40 min ETA",
    rating: 4.97,
    reviewCount: 28900,
    warrantyDays: 7,
    damageCover: 10000,
    bestseller: true,
    checklist: [
      "Seal-check of brand-new monodose facial kit before opening",
      "Disposable bedsheet & sterilized stainless steel tools setup",
      "Ultrasonic exfoliation, steam & lymphatic sculpting massage",
      "Post-session waste sealed and carried back by specialist",
    ],
    excluded: ["Medical dermatological prescriptions or chemical peels"],
    variants: [
      { id: "v-hydra", label: "Elysian Hydra-Peptide Facial", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-o3", label: "O3+ Bridal Radiance + De-tan", priceDelta: 400, durationDeltaMins: 15 },
    ],
    addons: [
      { id: "a-pedi", label: "Crystal Spa Pedicure", price: 549, note: "Includes cuticle care & heel polish" },
      { id: "a-threading", label: "Eyebrow & Upper Lip Threading", price: 99, note: "Organic cotton thread" },
    ],
    rateCard: [
      { item: "Rica Roll-on Full Arms + Underarms", price: "₹499" },
      { item: "Head & Neck Aroma Relief (20m)", price: "₹299" },
    ],
    leadProId: "pro-ananya",
  },
  {
    id: "srv-womens-spa",
    slug: "rica-waxing-and-spa-ritual",
    categorySlug: "womens-salon",
    categoryName: "Women's Salon & Spa",
    code: "01 / WOMEN'S SALON",
    title: "Rica Roll-On Waxing & Spa",
    subtitle: "Painless Italian liposoluble wax, aloe soothing gel & aromatherapy spa.",
    description:
      "Hygienic single-use Rica roll-on cartridges with disposable strips and calming post-wax azulene lotion.",
    price: 699,
    originalPrice: 899,
    durationMins: 55,
    etaLabel: "45 min ETA",
    rating: 4.94,
    reviewCount: 34100,
    warrantyDays: 7,
    damageCover: 10000,
    checklist: [
      "Pre-wax antiseptic cleanser & powder prep",
      "Fresh sealed Rica white chocolate / aloe roll-on cartridge",
      "Soothing post-wax azulene oil & cooling gel",
    ],
    excluded: ["Waxing on sunburned or broken skin"],
    variants: [
      { id: "v-arms-legs", label: "Full Arms + Half Legs + Underarms", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-full-body", label: "Full Body Rica + Spa Pedicure", priceDelta: 900, durationDeltaMins: 45 },
    ],
    addons: [
      { id: "a-back-massage", label: "30-Min Aromatherapy Back Massage", price: 499, note: "Warm lavender/eucalyptus oil" },
    ],
    rateCard: [
      { item: "Underarms Rica Peel-Off", price: "₹149" },
      { item: "Classic Cuticle Manicure", price: "₹399" },
    ],
    leadProId: "pro-ananya",
  },
  {
    id: "srv-women-swedish-massage",
    slug: "stress-relief-swedish-massage",
    categorySlug: "womens-spa",
    categoryName: "Spa for Women",
    code: "01 / WOMEN'S SPA",
    title: "Stress Relief Swedish Massage",
    subtitle: "A calming full-body massage to ease everyday tension.",
    description: "A restorative 60-minute Swedish massage with flowing strokes and warm, skin-friendly oil, performed by a trained therapist at home.",
    price: 1319,
    durationMins: 60,
    etaLabel: "40 min ETA",
    rating: 4.80,
    reviewCount: 344500,
    warrantyDays: 0,
    damageCover: 10000,
    checklist: ["Therapist brings fresh linens and massage oil", "Pressure and focus areas discussed before the session", "60-minute full-body Swedish massage"],
    excluded: ["Medical or injury rehabilitation massage"],
    variants: [{ id: "v-swedish-60", label: "Swedish massage · 60 mins", priceDelta: 0, durationDeltaMins: 0 }],
    addons: [],
    rateCard: [{ item: "Stress Relief Swedish Massage · 60 mins", price: "₹1,319" }],
    leadProId: "pro-ananya",
  },
  {
    id: "srv-women-deep-tissue-massage",
    slug: "deep-tissue-pain-relief-massage",
    categorySlug: "womens-spa",
    categoryName: "Spa for Women",
    code: "01 / WOMEN'S SPA",
    title: "Deep Tissue Pain Relief Massage",
    subtitle: "Focused, firm-pressure care for persistent muscle tension.",
    description: "A 60-minute deep-tissue session focused on tight areas, with pressure tailored to your comfort by a trained therapist.",
    price: 1469,
    durationMins: 60,
    etaLabel: "40 min ETA",
    rating: 4.81,
    reviewCount: 258700,
    warrantyDays: 0,
    damageCover: 10000,
    checklist: ["Therapist brings fresh linens and massage oil", "Pressure and focus areas discussed before the session", "60-minute deep-tissue massage"],
    excluded: ["Medical or injury rehabilitation massage"],
    variants: [{ id: "v-deep-tissue-60", label: "Deep tissue massage · 60 mins", priceDelta: 0, durationDeltaMins: 0 }],
    addons: [],
    rateCard: [{ item: "Deep Tissue Pain Relief Massage · 60 mins", price: "₹1,469" }],
    leadProId: "pro-ananya",
  },
  {
    id: "srv-women-threading",
    slug: "women-threading",
    categorySlug: "womens-salon",
    categoryName: "Women's Salon & Spa",
    code: "01 / WOMEN'S SALON",
    title: "Threading",
    subtitle: "Precise eyebrow and facial threading at home.",
    description: "A quick, hygienic threading service using fresh cotton thread and a gentle finish.",
    price: 49,
    durationMins: 10,
    etaLabel: "40 min ETA",
    rating: 4.86,
    reviewCount: 3300000,
    warrantyDays: 0,
    damageCover: 10000,
    checklist: ["Fresh cotton thread", "Shape and areas confirmed before starting", "Gentle post-threading soothing care"],
    excluded: ["Areas with active irritation or broken skin"],
    variants: [{ id: "v-threading-basic", label: "Eyebrow threading", priceDelta: 0, durationDeltaMins: 0 }],
    addons: [],
    rateCard: [{ item: "Eyebrow Threading", price: "₹49" }],
    leadProId: "pro-ananya",
  },
  {
    id: "srv-women-threading-luxe",
    slug: "women-threading-luxe",
    categorySlug: "womens-salon",
    categoryName: "Women's Salon & Spa",
    code: "01 / WOMEN'S SALON",
    title: "Threading · Luxe",
    subtitle: "A detailed threading ritual with your choice of eight areas.",
    description: "Choose from eight threading options, performed with fresh cotton thread and gentle finishing care.",
    price: 99,
    durationMins: 10,
    etaLabel: "40 min ETA",
    rating: 4.91,
    reviewCount: 558000,
    warrantyDays: 0,
    damageCover: 10000,
    checklist: ["Fresh cotton thread", "Choose from eight threading areas", "Gentle post-threading soothing care"],
    excluded: ["Areas with active irritation or broken skin"],
    variants: [{ id: "v-threading-luxe", label: "Luxe threading · 8 options", priceDelta: 0, durationDeltaMins: 0 }],
    addons: [],
    rateCard: [{ item: "Luxe Threading", price: "₹99" }],
    leadProId: "pro-ananya",
  },
  {
    id: "srv-women-peel-off-face-wax",
    slug: "peel-off-face-waxing",
    categorySlug: "womens-salon",
    categoryName: "Women's Salon & Spa",
    code: "01 / WOMEN'S SALON",
    title: "Peel-Off Face Waxing",
    subtitle: "Gentle peel-off waxing for your choice of facial areas.",
    description: "A hygienic facial waxing session with a choice of seven options and soothing aftercare.",
    price: 89,
    durationMins: 30,
    etaLabel: "40 min ETA",
    rating: 4.84,
    reviewCount: 665600,
    warrantyDays: 0,
    damageCover: 10000,
    checklist: ["Skin and wax suitability checked first", "Fresh applicators and clean setup", "Soothing post-wax care"],
    excluded: ["Sunburned, irritated, or broken skin"],
    variants: [{ id: "v-peel-face", label: "Peel-off face wax · 7 options", priceDelta: 0, durationDeltaMins: 0 }],
    addons: [],
    rateCard: [{ item: "Peel-Off Face Waxing", price: "₹89" }],
    leadProId: "pro-ananya",
  },
  {
    id: "srv-women-cirepil-visage-wax",
    slug: "cirepil-pr-visage-face-wax",
    categorySlug: "womens-salon",
    categoryName: "Women's Salon & Spa",
    code: "01 / WOMEN'S SALON",
    title: "Cirepil PR Visage Face Wax",
    subtitle: "A precision face-wax ritual with seven area options.",
    description: "Professional Cirepil PR Visage face waxing with fresh applicators and soothing aftercare.",
    price: 199,
    durationMins: 10,
    etaLabel: "40 min ETA",
    rating: 4.89,
    reviewCount: 126800,
    warrantyDays: 0,
    damageCover: 10000,
    checklist: ["Skin and wax suitability checked first", "Fresh applicators and clean setup", "Soothing post-wax care"],
    excluded: ["Sunburned, irritated, or broken skin"],
    variants: [{ id: "v-cirepil-visage", label: "Cirepil face wax · 7 options", priceDelta: 0, durationDeltaMins: 0 }],
    addons: [],
    rateCard: [{ item: "Cirepil PR Visage Face Wax", price: "₹199" }],
    leadProId: "pro-ananya",
  },

  // 02. MEN'S SALON & MASSAGE
  {
    id: "srv-mens-grooming",
    slug: "mens-precision-grooming",
    categorySlug: "mens-salon",
    categoryName: "Men's Salon & Massage",
    code: "02 / MEN'S SALON",
    title: "Men's Precision Haircut & Beard",
    subtitle: "Zero-hair-fall-on-floor cape, UV-sanitized clippers & scalp wash.",
    description:
      "Clean, structured grooming session with vacuum-assisted apron containment and sanitized Wahl/Andis clippers.",
    price: 399,
    durationMins: 40,
    etaLabel: "30 min ETA",
    rating: 4.92,
    reviewCount: 41300,
    warrantyDays: 7,
    damageCover: 10000,
    bestseller: true,
    checklist: [
      "UV-sanitized blades & fresh disposable neck strip",
      "Consultation & precision haircut + taper fade",
      "Beard sculpting or clean shave with warm towel",
      "Full floor vacuum sweep before departure",
    ],
    excluded: ["Bleach or permanent chemical straightening"],
    variants: [
      { id: "v-cut", label: "Haircut + Beard Styling", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-cut-massage", label: "Haircut + 20m Champi Massage", priceDelta: 200, durationDeltaMins: 20 },
    ],
    addons: [
      { id: "a-detan", label: "Charcoal De-tan Face Mask", price: 199, note: "15-min cooling peel" },
    ],
    rateCard: [
      { item: "Ammonia-free hair color application", price: "₹349" },
    ],
    leadProId: "pro-ananya",
  },
  {
    id: "srv-mens-massage",
    slug: "mens-deep-tissue-massage",
    categorySlug: "mens-salon",
    categoryName: "Men's Salon & Massage",
    code: "02 / MEN'S SALON",
    title: "Deep Tissue & Sports Massage",
    subtitle: "Foldable spa table brought to your home, warm herbal oil & trigger-point relief.",
    description:
      "60-to-90 minute therapeutic deep tissue or Swedish bodywork session designed for desk stiffness and athletic recovery.",
    price: 1099,
    originalPrice: 1399,
    durationMins: 60,
    etaLabel: "45 min ETA",
    rating: 4.95,
    reviewCount: 22400,
    warrantyDays: 7,
    damageCover: 10000,
    checklist: [
      "Sanitized portable massage bed & fresh disposable linens",
      "Pressure calibration check (light, medium, or deep tissue)",
      "Targeted neck, shoulder, lower-back & calf muscle release",
    ],
    excluded: ["Medical physiotherapy or spinal manipulation"],
    variants: [
      { id: "v-60m", label: "60-Min Deep Tissue Relief", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-90m", label: "90-Min Full Recovery + Foot Reflexology", priceDelta: 450, durationDeltaMins: 30 },
    ],
    addons: [
      { id: "a-potli", label: "Warm Herbal Potli Compress", price: 249, note: "Eases lower back tension" },
    ],
    rateCard: [
      { item: "20-Min Head & Shoulder Express", price: "₹399" },
    ],
    leadProId: "pro-ananya",
  },

  // 03. CLEANING & PEST CONTROL
  {
    id: "srv-full-home-clean",
    slug: "full-home-deep-cleaning",
    categorySlug: "cleaning-pest",
    categoryName: "Cleaning & Pest Control",
    code: "03 / CLEANING & PEST",
    title: "Full Home Deep Cleaning",
    subtitle: "42-point mechanized floor scrubbing, kitchen degreasing & bath descaling.",
    description:
      "Multi-technician crew equipped with single-disc floor scrubbers, HEPA extraction, and dry-steam sanitization.",
    price: 2999,
    originalPrice: 3699,
    durationMins: 240,
    etaLabel: "Today 4:30 PM",
    rating: 4.93,
    reviewCount: 31200,
    warrantyDays: 7,
    damageCover: 10000,
    bestseller: true,
    checklist: [
      "Single-disc machine scrubbing & dry/wet vacuuming of all floors",
      "Complete bathroom descaling (tiles, glass cubicles, chrome fixtures)",
      "Kitchen chimney exterior, backsplash & hob degreasing",
      "Window tracks, grilles, ceiling fans & switchboards wiped",
    ],
    excluded: ["External high-rise glass exterior beyond balcony reach"],
    variants: [
      { id: "v-1bhk", label: "1 BHK Apartment", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-2bhk", label: "2 BHK Apartment", priceDelta: 900, durationDeltaMins: 60 },
      { id: "v-3bhk", label: "3 BHK Apartment", priceDelta: 1800, durationDeltaMins: 120 },
    ],
    addons: [
      { id: "a-sofa", label: "5-Seater Sofa Shampoo & Extraction", price: 599, note: "Inject-extract foam wash" },
      { id: "a-fridge", label: "Refrigerator Deep Sanitize", price: 249, note: "Food-safe interior clean" },
    ],
    rateCard: [
      { item: "Additional balcony deep scrub", price: "₹299" },
      { item: "Cabinet interior wipe (empty)", price: "₹399" },
    ],
    leadProId: "pro-vikram",
  },
  {
    id: "srv-bathroom-clean",
    slug: "intense-bathroom-cleaning",
    categorySlug: "cleaning-pest",
    categoryName: "Cleaning & Pest Control",
    code: "03 / CLEANING & PEST",
    title: "Deep Bathroom Cleaning",
    subtitle: "Hard-water scale removal, grout brightening & matte-fixture safe care.",
    description:
      "Targeted descaling of shower glass, tile grout, exhaust fan, and ceramic fixtures using pH-calibrated non-etching solutions.",
    price: 499,
    durationMins: 60,
    etaLabel: "Today 5:00 PM",
    rating: 4.95,
    reviewCount: 54120,
    warrantyDays: 7,
    damageCover: 10000,
    bestseller: true,
    checklist: [
      "Tile wall & floor grout mechanized brush scrub",
      "Hard-water stain removal from glass partitions & mirrors",
      "WC interior, cistern exterior & health faucet descaling",
      "Exhaust fan blades & ceiling cobweb clearing",
    ],
    excluded: ["Acid wash on natural Italian marble (uses safe pH-neutral polish instead)"],
    variants: [
      { id: "v-1bath", label: "1 Bathroom", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-2bath", label: "2 Bathrooms", priceDelta: 449, durationDeltaMins: 45 },
      { id: "v-3bath", label: "3 Bathrooms", priceDelta: 899, durationDeltaMins: 90 },
    ],
    addons: [
      { id: "a-steam", label: "140°C Steam Sterilization", price: 149, note: "Kills 99.9% surface bacteria" },
    ],
    rateCard: [{ item: "Silicone sealant mildew scrub", price: "Included" }],
    leadProId: "pro-vikram",
  },
  {
    id: "srv-water-tank",
    slug: "water-tank-cleaning",
    categorySlug: "cleaning-pest",
    categoryName: "Cleaning & Pest Control",
    code: "03 / CLEANING & PEST",
    title: "Water tank cleaning",
    subtitle: "Underground and overhead tank cleaning",
    description:
      "6-stage mechanized dewatering, sludge vacuuming, high-pressure wall scrubbing, antibacterial food-grade spray, and UV irradiation.",
    price: 999,
    originalPrice: 1299,
    durationMins: 90,
    etaLabel: "Tomorrow 9:00 AM",
    rating: 4.94,
    reviewCount: 3420,
    warrantyDays: 30,
    damageCover: 10000,
    isNew: true,
    checklist: [
      "Complete mechanical dewatering & bottom silt/sludge suction",
      "High-pressure 140-bar rotary wall & floor jet wash",
      "Food-grade hydrogen peroxide antibacterial wall misting",
      "UV-C tank interior sterilization & TDS quality verification",
    ],
    excluded: ["Structural concrete crack masonry inside sumps"],
    variants: [
      { id: "v-1000l", label: "Overhead Tank (Up to 1,500L)", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-sump", label: "Underground Sump (Up to 5,000L)", priceDelta: 600, durationDeltaMins: 45 },
      { id: "v-combo", label: "Overhead + Underground Combo", priceDelta: 1100, durationDeltaMins: 75 },
    ],
    addons: [
      { id: "a-tds-report", label: "Digital Water Quality & Chlorine Test", price: 149, note: "Before & after TDS + pH readout" },
    ],
    rateCard: [
      { item: "Additional 1,000L tank capacity", price: "₹350" },
      { item: "Float valve replacement (brass)", price: "₹450" },
    ],
    leadProId: "pro-vikram",
  },
  {
    id: "srv-bathroom-restoration",
    slug: "bathroom-restoration",
    categorySlug: "cleaning-pest",
    categoryName: "Cleaning & Pest Control",
    code: "03 / CLEANING & PEST",
    title: "Bathroom restoration",
    subtitle: "Grout cleaning, resealing and minor repairs",
    description:
      "Rejuvenates aging bathrooms by stripping stained cement grout, refilling with waterproof stain-proof epoxy grout, resealing edges, and fixing loose fixtures.",
    price: 1799,
    originalPrice: 2199,
    durationMins: 150,
    etaLabel: "Tomorrow 11:00 AM",
    rating: 4.92,
    reviewCount: 2180,
    warrantyDays: 180,
    damageCover: 10000,
    isNew: true,
    checklist: [
      "Motorized raking of blackened/cracked floor & wet-zone grout",
      "Anti-fungal waterproof epoxy grout refilling (matched tile shade)",
      "Silicone resealing around WC base, washbasin & shower glass",
      "Tightening loose towel rods, drain traps & tap aerators",
    ],
    excluded: ["Full structural tile replacement or concealed pipe demolition"],
    variants: [
      { id: "v-1rest", label: "1 Bathroom Full Restoration", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-2rest", label: "2 Bathrooms Restoration Pack", priceDelta: 1500, durationDeltaMins: 120 },
    ],
    addons: [
      { id: "a-anti-skid", label: "Invisible Anti-Skid Floor Treatment", price: 399, note: "Prevents wet-tile slips" },
    ],
    rateCard: [
      { item: "SS cockroach-trap floor drain cover", price: "₹280" },
      { item: "Shower glass silicone seal strip", price: "₹350" },
    ],
    leadProId: "pro-vikram",
  },
  {
    id: "srv-pest-proofing",
    slug: "pest-proofing",
    categorySlug: "cleaning-pest",
    categoryName: "Cleaning & Pest Control",
    code: "03 / CLEANING & PEST",
    title: "Pest-proofing",
    subtitle: "Termite prevention and rodent control",
    description:
      "Odorless, pet-safe perimeter barrier treatment for termites, cockroaches, ants, and concealed rodent entry sealing.",
    price: 1299,
    originalPrice: 1599,
    durationMins: 75,
    etaLabel: "Today 5:30 PM",
    rating: 4.91,
    reviewCount: 4890,
    warrantyDays: 90,
    damageCover: 10000,
    isNew: true,
    checklist: [
      "Thermal & moisture scan of wooden wardrobes, frames & skirting",
      "Targeted drill-fill-seal termiticide barrier along wall junctions",
      "Tamper-proof rodent bait stations & steel-mesh drain proofing",
      "90-day free re-service guarantee if activity reappears",
    ],
    excluded: ["Structural timber replacement"],
    variants: [
      { id: "v-pest-1bhk", label: "1 BHK / Studio Pest-Proofing", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-pest-2bhk", label: "2 BHK Complete Shield", priceDelta: 500, durationDeltaMins: 30 },
      { id: "v-pest-3bhk", label: "3 BHK + Balcony & Utility", priceDelta: 1000, durationDeltaMins: 60 },
    ],
    addons: [
      { id: "a-gel", label: "Kitchen Gel Baiting (Cockroach)", price: 299, note: "Zero-smell cabinet hinge application" },
    ],
    rateCard: [
      { item: "Extra tamper-proof rodent station", price: "₹199" },
    ],
    leadProId: "pro-vikram",
  },

  // 04. WALL MAKEOVER
  {
    id: "srv-wall-panels",
    slug: "fluted-wood-wall-panels",
    categorySlug: "wall-makeover",
    categoryName: "Wall Makeover",
    code: "04 / WALL MAKEOVER",
    title: "Fluted Oak & Acoustic Wall Panels",
    subtitle: "1-day clean installation of architectural wood louvers & LED backlighting.",
    description:
      "Precision laser-measured WPC/fluted oak and acoustic felt wall panels installed in 1 day with zero dust and concealed wiring.",
    price: 999,
    durationMins: 60,
    etaLabel: "Next-day visit",
    rating: 4.93,
    reviewCount: 1940,
    warrantyDays: 365,
    damageCover: 10000,
    checklist: [
      "Laser wall measurement & 3D panel layout preview",
      "Physical sample shade inspection (White Oak, Walnut, Charcoal)",
      "1-day clean installation with concealed adhesive & trims",
    ],
    excluded: ["₹999 audit fee is 100% adjusted against final panel order"],
    variants: [
      { id: "v-consult", label: "Design Visit + Laser Wall Audit", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-accent-60", label: "60 Sq.Ft. Fluted Panel Wall Package", priceDelta: 11500, durationDeltaMins: 300 },
    ],
    addons: [
      { id: "a-led", label: "Warm 3000K Recessed Cove LED Strip", price: 1499, note: "Includes concealed driver" },
    ],
    rateCard: [
      { item: "WPC Fluted Louver Panel (per sq.ft.)", price: "₹195 / sq.ft." },
    ],
    leadProId: "pro-imran",
  },
  {
    id: "srv-wall-molding",
    slug: "architectural-wallpaper-molding",
    categorySlug: "wall-makeover",
    categoryName: "Wall Makeover",
    code: "04 / WALL MAKEOVER",
    title: "Designer Wallpaper & Wall Molding",
    subtitle: "Wainscoting PU beadings, seamless non-woven wallpaper & corner trims.",
    description:
      "Crisp Parisian/minimalist wall moldings and bubble-free imported wallpaper installation in under 4 hours.",
    price: 1499,
    durationMins: 120,
    etaLabel: "Next-day visit",
    rating: 4.90,
    reviewCount: 3250,
    warrantyDays: 180,
    damageCover: 10000,
    checklist: [
      "Wall primer & sanding prep for seamless adhesion",
      "Laser-leveled PU molding frames or roll-to-roll pattern match",
      "Zero-bubble finishing & adhesive wipe-down",
    ],
    excluded: ["Wallpaper rolls billed separately if not bundled"],
    variants: [
      { id: "v-wp-1", label: "Wallpaper Install (Up to 3 Rolls)", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-molding-wall", label: "PU Wall Molding Frame (100 Sq.Ft.)", priceDelta: 3500, durationDeltaMins: 180 },
    ],
    addons: [
      { id: "a-remove-old", label: "Old Wallpaper Stripping & Skim", price: 699, note: "Per accent wall" },
    ],
    rateCard: [{ item: "Additional wallpaper roll install", price: "₹450 / roll" }],
    leadProId: "pro-vikram",
  },

  // 05. PAINTING & UPGRADE
  {
    id: "srv-painting-audit",
    slug: "architectural-wall-painting",
    categorySlug: "painting-upgrade",
    categoryName: "Painting & Upgrade",
    code: "05 / PAINTING & UPGRADE",
    title: "Laser Wall Audit & Painting",
    subtitle: "Moisture thermal scan, dust-free Festool sanding & 1-year finish cover.",
    description:
      "On-site laser measurement & dampness mapping with itemized quote for Asian Paints Royale, Dulux Velvet, or textured accents.",
    price: 299,
    durationMins: 45,
    etaLabel: "Next-day audit",
    rating: 4.92,
    reviewCount: 8420,
    warrantyDays: 365,
    damageCover: 10000,
    checklist: [
      "Laser room dimensioning (accurate to 1mm)",
      "Pinless wall moisture & dampness inspection",
      "Physical shade card consultation + fixed-rate PDF quote",
    ],
    excluded: ["Inspection fee ₹299 is 100% credited into final painting order"],
    variants: [
      { id: "v-audit", label: "Home Laser Audit & Quote", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-express-room", label: "1-Room Express Repaint (Up to 150 sqft)", priceDelta: 3700, durationDeltaMins: 300 },
    ],
    addons: [
      { id: "a-damp", label: "Waterproof Primer Coat Upgrade", price: 699, note: "Recommended for bathroom-adjacent walls" },
    ],
    rateCard: [
      { item: "Royal Emulsion (per sq.ft.)", price: "₹26 / sq.ft." },
      { item: "Dust-free putty + sanding (2 coats)", price: "₹12 / sq.ft." },
    ],
    leadProId: "pro-vikram",
  },
  {
    id: "srv-waterproofing",
    slug: "waterproofing-leakage-treatment",
    categorySlug: "painting-upgrade",
    categoryName: "Painting & Upgrade",
    code: "05 / PAINTING & UPGRADE",
    title: "Waterproofing",
    subtitle: "Terrace, bathroom and wall leakage treatment",
    description:
      "Infrared dampness detection followed by multi-layer crystalline & elastomeric PU waterproofing membrane for terraces, sunken bathrooms, and exterior walls.",
    price: 499,
    durationMins: 60,
    etaLabel: "Next-day inspection",
    rating: 4.91,
    reviewCount: 1680,
    warrantyDays: 365,
    damageCover: 10000,
    isNew: true,
    checklist: [
      "Thermal moisture camera scan to trace exact seepage path",
      "Crack V-grooving & polymer-modified mortar sealing",
      "2-coat elastomeric UV-resistant waterproof membrane quote/application",
      "5-year structural waterproofing warranty option on full treatment",
    ],
    excluded: ["₹499 thermal audit is credited 100% toward waterproofing execution"],
    variants: [
      { id: "v-wp-audit", label: "Thermal Dampness Audit & Mapping", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-wp-bath", label: "Bathroom Grout + Sealant Injection (1 Bath)", priceDelta: 2499, durationDeltaMins: 150 },
      { id: "v-wp-terrace", label: "Terrace Membrane Coat (Up to 300 Sq.Ft.)", priceDelta: 9500, durationDeltaMins: 360 },
    ],
    addons: [
      { id: "a-anti-fungal", label: "Interior Anti-Fungal Damp-Block Primer", price: 899, note: "Stops paint bubbling" },
    ],
    rateCard: [
      { item: "Dr. Fixit / Fosroc PU Terrace Coat", price: "₹42 / sq.ft." },
      { item: "PU Grouting Injection Nozzle", price: "₹350 / point" },
    ],
    leadProId: "pro-vikram",
  },

  // 06. AC & APPLIANCE REPAIR
  {
    id: "srv-ac-foam",
    slug: "foam-jet-ac-service",
    categorySlug: "appliances",
    categoryName: "AC & Appliance Repair",
    code: "06 / AC & APPLIANCES",
    title: "AC Service & Repair",
    subtitle: "Split & window indoor/outdoor jet wash, drain flush & airflow check.",
    description:
      "Deep foam-chemistry cleaning of evaporator coils, blower wheel, and outdoor condenser with waterproof containment shroud.",
    price: 499,
    originalPrice: 649,
    durationMins: 45,
    etaLabel: "35 min ETA",
    rating: 4.94,
    reviewCount: 48210,
    warrantyDays: 30,
    damageCover: 10000,
    bestseller: true,
    checklist: [
      "Pre-service amp draw, cooling delta & airflow baseline measurement",
      "360° waterproof AC containment jacket setup",
      "Active foam application & 120-bar coil jet wash",
      "Condensate drain line pressure flush to stop water dripping",
    ],
    excluded: ["Refrigerant gas refill (billed only if leak detected via pressure test)"],
    variants: [
      { id: "v-1ac", label: "1 AC Unit (Split/Window)", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-2ac", label: "2 AC Units (Bundle)", priceDelta: 420, durationDeltaMins: 35 },
      { id: "v-3ac", label: "3 AC Units (Home Pack)", priceDelta: 840, durationDeltaMins: 70 },
    ],
    addons: [
      { id: "a-rust", label: "Anti-rust coil shield coat", price: 249, note: "Protects copper U-bends from corrosion" },
      { id: "a-filter", label: "Activated carbon dust filter", price: 199, note: "Cut-to-fit PM2.5 indoor mesh" },
    ],
    rateCard: [
      { item: "Gas refill + nitrogen leak test", price: "₹2,500" },
      { item: "Capacitor replacement (35/50 MFD)", price: "₹450" },
    ],
    leadProId: "pro-rajesh",
  },
  {
    id: "srv-washer-repair",
    slug: "washing-machine-diagnostic",
    categorySlug: "appliances",
    categoryName: "AC & Appliance Repair",
    code: "06 / AC & APPLIANCES",
    title: "Washing Machine Repair",
    subtitle: "Front-load & top-load spin, drain, drum bearing & PCB inspection.",
    description:
      "Fixed inspection fee adjusted in final repair bill if you proceed. OEM spare parts sourced with 90-day replacement guarantee.",
    price: 249,
    durationMins: 40,
    etaLabel: "45 min ETA",
    rating: 4.89,
    reviewCount: 16400,
    warrantyDays: 90,
    damageCover: 10000,
    checklist: [
      "Inlet solenoid valve & water pressure inspection",
      "Drain pump & lint trap obstruction clearing",
      "Direct-drive / belt motor & shock damper check",
    ],
    excluded: ["OEM spare parts quoted via digital rate card before fitting"],
    variants: [
      { id: "v-front", label: "Front-Load Automatic", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-top", label: "Top-Load Automatic", priceDelta: -50, durationDeltaMins: -10 },
    ],
    addons: [
      { id: "a-descaler", label: "Drum tub descaling wash", price: 299, note: "Removes detergent biofilm & odor" },
    ],
    rateCard: [
      { item: "Inlet water solenoid valve", price: "₹850" },
      { item: "Drain pump motor (OEM)", price: "₹1,450" },
    ],
    leadProId: "pro-rajesh",
  },
  {
    id: "srv-ro-service",
    slug: "ro-water-purifier-service",
    categorySlug: "appliances",
    categoryName: "AC & Appliance Repair",
    code: "06 / AC & APPLIANCES",
    title: "RO water purifier service",
    subtitle: "Filter replacement and maintenance",
    description:
      "Compatible with Kent, Aquaguard, Pureit, Livpure & Native RO systems: full tank sanitization, TDS calibration, and genuine sediment/carbon/membrane filter swap.",
    price: 399,
    originalPrice: 499,
    durationMins: 45,
    etaLabel: "40 min ETA",
    rating: 4.94,
    reviewCount: 9120,
    warrantyDays: 90,
    damageCover: 10000,
    isNew: true,
    checklist: [
      "Inlet & purified water TDS + pressure pump check",
      "Storage tank antibacterial flush & UV chamber wipe",
      "Sediment, pre-carbon & post-carbon cartridge inspection/swap",
      "TDS valve calibration to optimal 60–120 ppm range",
    ],
    excluded: ["Replacement RO membrane / cartridges billed at audited MRP if needed"],
    variants: [
      { id: "v-ro-check", label: "Complete RO Service + Tank Sanitize", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-ro-kit", label: "Service + Full 3-Filter Kit Replacement", priceDelta: 1450, durationDeltaMins: 20 },
    ],
    addons: [
      { id: "a-ro-membrane", label: "High-Recovery RO Membrane (80 GPD)", price: 1199, note: "Removes up to 2,000 ppm TDS" },
    ],
    rateCard: [
      { item: "Sediment + Carbon Inline Set", price: "₹750" },
      { item: "RO Booster Pump (24V DC)", price: "₹1,650" },
    ],
    leadProId: "pro-rajesh",
  },
  {
    id: "srv-solar-maintenance",
    slug: "solar-panel-maintenance",
    categorySlug: "appliances",
    categoryName: "AC & Appliance Repair",
    code: "06 / AC & APPLIANCES",
    title: "Solar panel maintenance",
    subtitle: "Panel cleaning and inspection",
    description:
      "Restores up to 18–25% lost kWh output using deionized soft-brush washing, MC4 junction tightening, and inverter string voltage diagnostics.",
    price: 799,
    originalPrice: 999,
    durationMins: 75,
    etaLabel: "Tomorrow 8:00 AM",
    rating: 4.93,
    reviewCount: 1140,
    warrantyDays: 30,
    damageCover: 10000,
    isNew: true,
    checklist: [
      "Deionized zero-mineral water wash with non-abrasive telescopic brush",
      "Removal of bird droppings, dust crust & moss along aluminum frames",
      "Inverter DC/AC voltage readout & MC4 connector thermal check",
      "Before & after peak wattage generation snapshot",
    ],
    excluded: ["Scaffolding above 2nd-floor pitched roofs without safety railing"],
    variants: [
      { id: "v-solar-3kw", label: "Up to 3 kW System (6–8 Panels)", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-solar-5kw", label: "5 kW System (10–14 Panels)", priceDelta: 500, durationDeltaMins: 30 },
      { id: "v-solar-10kw", label: "10 kW Villa / Commercial Array", priceDelta: 1300, durationDeltaMins: 60 },
    ],
    addons: [
      { id: "a-bird-mesh", label: "Bird-Guard Edge Clips Check & Seal", price: 399, note: "Prevents pigeon nesting under panels" },
    ],
    rateCard: [
      { item: "MC4 waterproof connector swap", price: "₹250 / pair" },
    ],
    leadProId: "pro-rajesh",
  },

  // 07. ELECTRICIAN, PLUMBER & CARPENTER (+ SMART HOME / CCTV / SECURITY)
  {
    id: "srv-electrician-quick",
    slug: "electrician-inspection-and-fix",
    categorySlug: "native",
    categoryName: "UC Native Smart Hardware",
    code: "08 / NATIVE HARDWARE",
    title: "Electrician & Switchboard Care",
    subtitle: "MCB tripping diagnostics, ceiling fan install & wiring repair.",
    description:
      "Class-A licensed electrician arriving within 25 minutes with digital multimeter diagnostics and standard Schneider/Legrand spares.",
    price: 199,
    durationMins: 30,
    etaLabel: "25 min ETA",
    rating: 4.95,
    reviewCount: 62500,
    warrantyDays: 30,
    damageCover: 10000,
    bestseller: true,
    checklist: [
      "Fluke multimeter voltage & earth leakage check",
      "Safe main breaker isolation before any terminal work",
      "Clean installation or fault resolution + digital GST invoice",
    ],
    excluded: ["Concealed wall chasing requiring masonry"],
    variants: [
      { id: "v-diag", label: "Visit + Minor Fix (Up to 30m)", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-fan", label: "Ceiling Fan / Chandelier Install", priceDelta: 150, durationDeltaMins: 15 },
    ],
    addons: [
      { id: "a-socket", label: "Extra 6A/16A Modular Socket Fit", price: 149, note: "Labor only; hardware at MRP" },
    ],
    rateCard: [
      { item: "MCB single-pole replacement (Schneider)", price: "₹280" },
      { item: "16A AC power socket + plate", price: "₹420" },
    ],
    leadProId: "pro-imran",
  },
  {
    id: "srv-plumbing-quick",
    slug: "plumber-leak-and-fixture",
    categorySlug: "native",
    categoryName: "UC Native Smart Hardware",
    code: "08 / NATIVE HARDWARE",
    title: "Plumbing Leak & Fixture Care",
    subtitle: "Concealed mixer cartridge, jet spray, siphon & sink trap calibration.",
    description:
      "Fast resolution for dripping taps, low shower pressure, blocked traps, and Jaquar/Kohler cartridge replacements.",
    price: 199,
    durationMins: 35,
    etaLabel: "30 min ETA",
    rating: 4.91,
    reviewCount: 38700,
    warrantyDays: 30,
    damageCover: 10000,
    checklist: [
      "Pressure line & angle-valve isolation test",
      "Ceramic cartridge / washer precision replacement",
      "Zero-leak PTFE sealing & pressure test",
    ],
    excluded: ["Overhead terrace tank structural welding"],
    variants: [
      { id: "v-tap", label: "Tap / Jet Spray / Trap Fix", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-mixer", label: "Concealed Wall Mixer Service", priceDelta: 249, durationDeltaMins: 25 },
    ],
    addons: [
      { id: "a-drain", label: "Motorized Sink Drain Unclog", price: 299, note: "Clears grease & hair blockages" },
    ],
    rateCard: [
      { item: "Stainless braided hose (450mm)", price: "₹220" },
      { item: "Health faucet full set (ABS)", price: "₹550" },
    ],
    leadProId: "pro-imran",
  },
  {
    id: "srv-smart-home",
    slug: "smart-home-installation",
    categorySlug: "native",
    categoryName: "UC Native Smart Hardware",
    code: "08 / NATIVE HARDWARE",
    title: "Smart home installation",
    subtitle: "Smart lights, switches, sensors and automation",
    description:
      "Turn existing switchboards and lighting into an app- and voice-controlled smart home (Apple Home, Google Home, Alexa, Matter & Zigbee) without rewiring walls.",
    price: 699,
    originalPrice: 899,
    durationMins: 60,
    etaLabel: "45 min ETA",
    rating: 4.96,
    reviewCount: 2840,
    warrantyDays: 90,
    damageCover: 10000,
    isNew: true,
    image: "/images/cat-smart-home.webp",
    checklist: [
      "Neutral wire & Wi-Fi 2.4GHz signal survey at switchboard",
      "Concealed smart relay / touch switch panel fitting",
      "Motion sensor & smart strip/bulb pairing with hub/app",
      "Custom automation scenes setup ('Leave Home', 'Night Dim')",
    ],
    excluded: ["Smart switch/bulb hardware if not supplied by customer"],
    variants: [
      { id: "v-sh-1", label: "1 Room / Switchboard Retrofit (Up to 4 Nodes)", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-sh-2", label: "2 BHK Smart Starter (3 Switchboards + 2 Sensors)", priceDelta: 1200, durationDeltaMins: 75 },
    ],
    addons: [
      { id: "a-ir", label: "Universal Smart IR Blaster Setup (AC/TV)", price: 299, note: "Control legacy AC via phone" },
    ],
    rateCard: [
      { item: "4-Node Retrofit Wi-Fi Switch Module", price: "₹1,899" },
      { item: "Zigbee Motion / Door Sensor", price: "₹999" },
    ],
    leadProId: "pro-imran",
  },
  {
    id: "srv-cctv",
    slug: "cctv-installation",
    categorySlug: "trades",
    categoryName: "Electrician, Plumber & Carpenter",
    code: "07 / TRADES & SMART HOME",
    title: "CCTV installation",
    subtitle: "Camera setup and maintenance",
    description:
      "Clean, concealed-conduit installation and maintenance for Wi-Fi, PoE, and DVR/NVR security cameras with mobile remote-view pairing.",
    price: 599,
    originalPrice: 799,
    durationMins: 60,
    etaLabel: "45 min ETA",
    rating: 4.94,
    reviewCount: 3610,
    warrantyDays: 90,
    damageCover: 10000,
    isNew: true,
    image: "/images/cat-smart-home.webp",
    checklist: [
      "Blind-spot & night-vision angle survey before drilling",
      "Precision mounting with weather-sealed BNC/PoE connectors",
      "Concealed PVC trunking/cable dressing along corners",
      "Mobile app live-feed, motion alerts & SD/NVR recording test",
    ],
    excluded: ["Camera/NVR hardware & Cat6/coaxial cable beyond 10m per cam"],
    variants: [
      { id: "v-cam-1", label: "1–2 Wi-Fi / Indoor Cameras Setup", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-cam-4", label: "4-Camera Full Home / DVR System", priceDelta: 1200, durationDeltaMins: 120 },
      { id: "v-cam-maint", label: "Existing CCTV Fault & Lens Service", priceDelta: -150, durationDeltaMins: -15 },
    ],
    addons: [
      { id: "a-cloud", label: "UPS Backup & Surge Guard Setup", price: 249, note: "Keeps cams live during power cuts" },
    ],
    rateCard: [
      { item: "Cat6 / 3+1 CCTV Cable (per meter)", price: "₹35 / m" },
      { item: "Weatherproof outdoor junction box", price: "₹180" },
    ],
    leadProId: "pro-imran",
  },
  {
    id: "srv-home-security",
    slug: "home-security-locks-and-doorbells",
    categorySlug: "native",
    categoryName: "UC Native Smart Hardware",
    code: "08 / NATIVE HARDWARE",
    title: "Native Smart Lock",
    subtitle: "Smart locks, video doorbells and security checks",
    description:
      "Precision carpentry & electronics installation for biometric mortise door locks, 2K video doorbells, magnetic window sensors, and a complete entry-point security check.",
    price: 899,
    originalPrice: 1199,
    durationMins: 75,
    etaLabel: "Same-day visit",
    rating: 4.96,
    reviewCount: 2490,
    warrantyDays: 180,
    damageCover: 10000,
    isNew: true,
    image: "/images/cat-smart-home.webp",
    checklist: [
      "Door frame thickness & mortise latch alignment audit",
      "Precision router/chisel cut for biometric smart lock fitment",
      "Video doorbell chime pairing & instant mobile alert check",
      "Main door, balcony latch & window grill security audit",
    ],
    excluded: ["Smart lock / doorbell unit if purchased separately"],
    variants: [
      { id: "v-sec-lock", label: "Biometric Smart Lock Installation", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-sec-bell", label: "Video Doorbell + Chime Setup", priceDelta: -300, durationDeltaMins: -30 },
      { id: "v-sec-full", label: "Smart Lock + Video Doorbell + Security Audit", priceDelta: 450, durationDeltaMins: 45 },
    ],
    addons: [
      { id: "a-mag-sensor", label: "2× Door/Window Intrusion Sensors", price: 499, note: "Instant phone chime when opened" },
    ],
    rateCard: [
      { item: "Heavy-duty SS strike plate upgrade", price: "₹320" },
    ],
    leadProId: "pro-imran",
  },

  // 08. NATIVE HARDWARE
  {
    id: "srv-native-ro",
    slug: "native-m2-smart-ro",
    categorySlug: "native",
    categoryName: "UC Native Smart Hardware",
    code: "08 / NATIVE HARDWARE",
    title: "Native Water Purifier",
    subtitle: "Needs zero servicing for 2 years. App TDS tracking & same-day installation.",
    description:
      "Engineered in-house by Urban Company: 10-stage RO+UV+Copper+Alkaline purifier with 2-year unconditional filter & service guarantee.",
    price: 15499,
    originalPrice: 18999,
    durationMins: 60,
    etaLabel: "Same-day install",
    rating: 4.96,
    reviewCount: 11200,
    warrantyDays: 730,
    damageCover: 10000,
    checklist: [
      "Inlet water pressure & TDS baseline verification",
      "Concealed food-grade pipe routing & wall mount",
      "UC App Wi-Fi pairing & real-time filter life calibration",
    ],
    excluded: ["Booster pump if building pressure is below 5 PSI (optional add-on)"],
    variants: [
      { id: "v-m2", label: "Native M2 (Smart App + 2-Yr Cover)", priceDelta: 0, durationDeltaMins: 0 },
      { id: "v-m1", label: "Native M1 (2-Yr Zero-Service Cover)", priceDelta: -3000, durationDeltaMins: 0 },
    ],
    addons: [
      { id: "a-prefilter", label: "External Sediment Pre-Filter Housing", price: 799, note: "Recommended for borewell water" },
    ],
    rateCard: [
      { item: "Standard installation & inlet tee", price: "₹0 (Included)" },
      { item: "2-Year filter & membrane cover", price: "₹0 (Included)" },
    ],
    leadProId: "pro-rajesh",
  },
  ...ADDED_SERVICES,
  ...MISSING_UC_SERVICES,
];

export const NATIVE_PRODUCTS: NativeProduct[] = [
  {
    id: "nat-m2",
    slug: "native-m2-smart-ro",
    code: "NATIVE / M2-RO",
    name: "Native Water Purifier",
    tagline: "Zero scheduled servicing for 2 years. Live TDS & filter telemetry.",
    price: 15499,
    warrantyYears: 2,
    specs: ["RO + UV + Copper + Alkaline", "8L Stainless Tank", "2-Yr Unconditional Cover"],
  },
  {
    id: "nat-lock",
    slug: "home-security-locks-and-doorbells",
    code: "NATIVE / LOCK-PRO",
    name: "Native Smart Lock",
    tagline: "3D facial + fingerprint + NFC unlock with same-day carpenter mortise fit.",
    price: 18999,
    warrantyYears: 3,
    specs: ["0.3s Semiconductor Print", "Built-in 2K Peephole Cam", "Emergency USB-C Power"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(categorySlug: string): ServiceItem[] {
  if (!categorySlug || categorySlug === "all") return SERVICES;
  return SERVICES.filter((s) => s.categorySlug === categorySlug);
}

export function getProById(id: string): ProProfile | undefined {
  return PROS.find((p) => p.id === id);
}

const PRO_PORTRAITS: Record<string, string> = {
  "pro-rajesh":
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
  "pro-ananya":
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
  "pro-vikram":
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
  "pro-imran":
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&crop=faces&w=500&h=620&q=80",
};

export function getProPortrait(proId: string): string {
  return PRO_PORTRAITS[proId] ?? PRO_PORTRAITS["pro-rajesh"];
}

function scoreFieldMatch(text: string, q: string, wordWeight: number, subWeight: number): number {
  const lower = text.toLowerCase();
  if (lower === q) return wordWeight * 2;
  const words = lower.split(/[^a-z0-9]+/).filter(Boolean);
  if (words.some((w) => w === q)) return wordWeight;
  if (words.some((w) => w.startsWith(q))) return Math.round(wordWeight * 0.75);
  if (lower.includes(q)) return subWeight;
  return 0;
}

/** Filters and ranks services by query relevance (exact/word title matches before incidental substrings). */
export function rankServicesByQuery(services: ServiceItem[], rawQuery: string): ServiceItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return services;
  return services
    .map((service) => {
      const titleScore = scoreFieldMatch(service.title, q, 100, 32);
      const categoryScore = scoreFieldMatch(service.categoryName, q, 35, 14);
      const subtitleScore = scoreFieldMatch(service.subtitle, q, 18, 6);
      const score = titleScore + categoryScore + subtitleScore;
      return { service, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return Number(Boolean(b.service.bestseller)) - Number(Boolean(a.service.bestseller));
    })
    .map((entry) => entry.service);
}

export function getCategoryImage(categorySlug: string): string {
  switch (categorySlug) {
    case "womens-salon":
    case "salon":
      return "/images/cat-salon.webp";
    case "womens-spa":
      return "/images/srv-salon-massage.webp";
    case "mens-salon":
      return "/images/cat-mens-salon.webp";
    case "cleaning-pest":
    case "cleaning":
      return "/images/cat-cleaning.webp";
    case "wall-makeover":
      return "/images/cat-wall-makeover.webp";
    case "painting-upgrade":
    case "painting":
      return "/images/cat-painting.webp";
    case "appliances":
      return "/images/cat-appliances.webp";
    case "trades":
      return "/images/cat-trades.webp";
    case "native":
      return "/images/native-hardware.webp";
    case "instahelp":
      return "/images/instahelp-promo.webp";
    case "laser-clinic":
      return "/images/srv-salon-hair-removal-device.webp";
    default:
      return "/images/hero-home-care.webp";
  }
}

const SERVICE_IMAGE_MAP: Record<string, string> = {
  // Women's salon and spa: use a different, service-matched photo for every tile.
  "srv-salon-clinical": "/images/srv-salon-facial-treatment.webp",
  "srv-womens-spa": "/images/srv-salon-wax-spa.webp",
  "srv-women-swedish-massage": "/images/srv-salon-massage.webp",
  "srv-women-deep-tissue-massage": "/images/srv-salon-massage-two.webp",
  "srv-women-threading": "/images/srv-salon-threading.webp",
  "srv-women-threading-luxe": "/images/srv-salon-brow-care.webp",
  "srv-women-peel-off-face-wax": "/images/srv-salon-waxing.webp",
  "srv-women-cirepil-visage-wax": "/images/srv-salon-hair-removal-device.webp",
  "srv-japanese-facial": "/images/srv-salon-facial-mask.webp",
  "srv-womens-pedicure": "/images/srv-salon-pedicure.webp",
  "srv-forest-essentials-facial": "/images/srv-salon-serum.webp",
  "srv-aroma-magic-facial": "/images/cat-salon.webp",
  "srv-hair-studio-women": "/images/srv-salon-stylist.webp",

  // Men's grooming and massage.
  "srv-mens-haircut": "/images/srv-mens-haircut.webp",
  "srv-mens-haircut-luxe": "/images/srv-mens-haircut-luxe.webp",
  "srv-beard-trimming-styling": "/images/srv-beard-trimming.jpg",
  "srv-grooming-essentials": "/images/srv-beard-trim.webp",
  "srv-mens-grooming": "/images/cat-mens-salon.webp",
  "srv-mens-abhyangam-massage": "/images/srv-mens-abhyangam.jpg",
  "srv-mens-vedic-signature-massage": "/images/srv-mens-vedic-massage.jpg",
  "srv-mens-massage": "/images/srv-mens-massage.webp",

  // Home cleaning and repair.
  "srv-full-home-by-room-cleaning": "/images/cat-cleaning.webp",
  "srv-living-bedroom-cleaning": "/images/srv-living-room-cleaning.jpg",
  "srv-sofa-cleaning": "/images/srv-sofa-cleaning.jpg",
  "srv-car-cleaning": "/images/srv-car-cleaning.webp",
  "srv-ikea-furniture-assembly": "/images/srv-furniture-assembly.jpg",
  "srv-stove-service-repair": "/images/srv-stove-cleaning.jpg",
  "srv-laptop-repair": "/images/srv-laptop-repair.webp",
  "srv-native-air-conditioner": "/images/cat-appliances.webp",
  "srv-full-home-clean": "/images/srv-deep-clean.webp",
  "srv-bathroom-clean": "/images/srv-bathroom-clean.jpg",
  "srv-water-tank": "/images/srv-water-tank.webp",
  "srv-bathroom-restoration": "/images/srv-bathroom-restoration.jpg",
  "srv-pest-proofing": "/images/srv-pest-proofing.webp",
  "srv-wall-panels": "/images/cat-wall-makeover.webp",
  "srv-wall-molding": "/images/cat-painting.webp",
  "srv-wall-floor-grouting": "/images/srv-tile-grouting.jpg",
  "srv-painting-audit": "/images/hero-home-care.webp",
  "srv-waterproofing": "/images/srv-waterproofing.webp",
  "srv-ac-foam": "/images/native-ac.webp",
  "srv-washer-repair": "/images/srv-washing-machine.webp",
  "srv-ro-service": "/images/srv-ro-purifier.webp",
  "srv-solar-maintenance": "/images/srv-solar-panel.webp",
  "srv-electrician-quick": "/images/cat-trades.webp",
  "srv-plumbing-quick": "/images/srv-plumbing.webp",
  "srv-smart-home": "/images/cat-smart-home.webp",
  "srv-cctv": "/images/srv-cctv.webp",
  "srv-home-security": "/images/srv-smart-lock.webp",
  "srv-native-ro": "/images/native-hardware.webp",
};

export function getServiceImage(service: ServiceItem): string {
  return SERVICE_IMAGE_MAP[service.id] ?? service.image ?? getCategoryImage(service.categorySlug);
}

export interface CampaignIdentity {
  headline: string;
  experienceLine: string;
  surfaceBg: string;
  borderColor: string;
  accentText: string;
  dividerColor: string;
  ctaText: string;
}

const CATEGORY_CAMPAIGNS: Record<string, CampaignIdentity> = {
  "womens-salon": {
    headline: "PRIVATE SPA RITUAL",
    experienceLine: "Unhurried salon glow with sealed single-use botanical kits at home.",
    surfaceBg: "bg-[#FBF3EF]",
    borderColor: "border-[#EAD3C8]",
    accentText: "text-[#9E4537]",
    dividerColor: "border-[#EAD3C8]",
    ctaText: "text-[#8A392D] hover:text-zinc-950",
  },
  "womens-spa": {
    headline: "SLOW DOWN, FEEL BETTER",
    experienceLine: "Restorative massage rituals, thoughtfully brought to your home.",
    surfaceBg: "bg-white",
    borderColor: "border-zinc-200",
    accentText: "text-[#653A80]",
    dividerColor: "border-zinc-200",
    ctaText: "text-[#653A80] hover:text-zinc-950",
  },
  "mens-salon": {
    headline: "BARBER CRAFT STUDIO",
    experienceLine: "Sharp scissor cuts, warm towel grooming, and quiet decompression.",
    surfaceBg: "bg-[#F4F0EA]",
    borderColor: "border-[#DED5C8]",
    accentText: "text-[#5C4530]",
    dividerColor: "border-[#DED5C8]",
    ctaText: "text-[#473423] hover:text-zinc-950",
  },
  "cleaning-pest": {
    headline: "SUNLIT SANCTUARY",
    experienceLine: "Every floor, tile, and water tank restored with gentle botanical care.",
    surfaceBg: "bg-[#EFF7F3]",
    borderColor: "border-[#C9E1D3]",
    accentText: "text-[#19664C]",
    dividerColor: "border-[#C9E1D3]",
    ctaText: "text-[#13513C] hover:text-zinc-950",
  },
  "wall-makeover": {
    headline: "ARCHITECTURAL TEXTURE",
    experienceLine: "Tactile fluted timber and limewash walls finished without household dust.",
    surfaceBg: "bg-[#FAF3E8]",
    borderColor: "border-[#E7D6B8]",
    accentText: "text-[#85541C]",
    dividerColor: "border-[#E7D6B8]",
    ctaText: "text-[#6D4313] hover:text-zinc-950",
  },
  "painting-upgrade": {
    headline: "LUMINOUS RENEWAL",
    experienceLine: "Crisp mineral finishes and infrared-tested monsoon waterproofing.",
    surfaceBg: "bg-[#F0F5FC]",
    borderColor: "border-[#CCDCF2]",
    accentText: "text-[#1D4E91]",
    dividerColor: "border-[#CCDCF2]",
    ctaText: "text-[#163F76] hover:text-zinc-950",
  },
  appliances: {
    headline: "SILENT CLIMATE & PURE WATER",
    experienceLine: "Restore whisper-quiet cooling, pure drinking glasses, and rooftop solar yield.",
    surfaceBg: "bg-[#EFF6FB]",
    borderColor: "border-[#C7DFEF]",
    accentText: "text-[#165A82]",
    dividerColor: "border-[#C7DFEF]",
    ctaText: "text-[#114666] hover:text-zinc-950",
  },
  trades: {
    headline: "EFFORTLESS SMART LIVING",
    experienceLine: "Keyless security, ambient scenes, and licensed home care in one visit.",
    surfaceBg: "bg-[#F3F4FC]",
    borderColor: "border-[#D3D6F1]",
    accentText: "text-[#353D96]",
    dividerColor: "border-[#D3D6F1]",
    ctaText: "text-[#292F78] hover:text-zinc-950",
  },
  native: {
    headline: "CONNECTED HOME, MADE SIMPLE",
    experienceLine: "Smart water care, secure entry, and connected home controls.",
    surfaceBg: "bg-[#F2F1ED]",
    borderColor: "border-[#D8D4C9]",
    accentText: "text-[#27272A]",
    dividerColor: "border-[#D8D4C9]",
    ctaText: "text-zinc-900 hover:text-blue-600",
  },
  instahelp: {
    headline: "HELP IN 15 MINUTES",
    experienceLine: "Trained home helpers for dishes, dusting, sweeping, and laundry resets.",
    surfaceBg: "bg-[#F0F6FC]",
    borderColor: "border-[#CBE0F4]",
    accentText: "text-[#164E8A]",
    dividerColor: "border-[#CBE0F4]",
    ctaText: "text-[#164E8A] hover:text-zinc-950",
  },
  "laser-clinic": {
    headline: "CLINICAL LASER AT HOME",
    experienceLine: "US-FDA approved cooling diode laser and dermal consultations privately at home.",
    surfaceBg: "bg-[#FAF0F3]",
    borderColor: "border-[#E9CED6]",
    accentText: "text-[#923252]",
    dividerColor: "border-[#E9CED6]",
    ctaText: "text-[#7A2743] hover:text-zinc-950",
  },
};

const SERVICE_CAMPAIGN_HEADLINES: Record<string, { headline: string; surfaceOverride?: string; accentOverride?: string }> = {
  "srv-salon-clinical": { headline: "RADIANT SKIN AT HOME", surfaceOverride: "bg-[#FBE9EE]", accentOverride: "text-[#9F3558]" },
  "srv-womens-spa": { headline: "EVENING AROMATHERAPY", surfaceOverride: "bg-[#F3ECFA]", accentOverride: "text-[#653A80]" },
  "srv-mens-grooming": { headline: "PRECISION CHAIR CRAFT", surfaceOverride: "bg-[#F2EDE4]", accentOverride: "text-[#66482E]" },
  "srv-mens-massage": { headline: "DEEP RECOVERY SESSION", surfaceOverride: "bg-[#EAF2FA]", accentOverride: "text-[#345B83]" },
  "srv-full-home-clean": { headline: "FULL SUNLIT RESET", surfaceOverride: "bg-[#EAF5EE]", accentOverride: "text-[#2E6945]" },
  "srv-bathroom-clean": { headline: "CRYSTAL SHINE FINISH", surfaceOverride: "bg-[#E9F6F6]", accentOverride: "text-[#21696A]" },
  "srv-water-tank": {
    headline: "PURE FROM ROOF TO TAP",
    surfaceOverride: "bg-[#EDF7FA]",
    accentOverride: "text-[#0F5E78]",
  },
  "srv-bathroom-restoration": { headline: "RESTORED LIKE DAY ONE", surfaceOverride: "bg-[#F3F6F1]", accentOverride: "text-[#365D3B]" },
  "srv-pest-proofing": {
    headline: "SILENT BOTANICAL SHIELD",
    surfaceOverride: "bg-[#F5F7EE]",
    accentOverride: "text-[#4D641C]",
  },
  "srv-wall-panels": { headline: "FLUTED OAK CALM", surfaceOverride: "bg-[#FAF3E8]", accentOverride: "text-[#85541C]" },
  "srv-wall-molding": { headline: "PARISIAN DETAILING", surfaceOverride: "bg-[#F7EEF4]", accentOverride: "text-[#7A3D60]" },
  "srv-painting-audit": { headline: "FRESH GALLERY WALLS", surfaceOverride: "bg-[#F0F5FC]", accentOverride: "text-[#1D4E91]" },
  "srv-waterproofing": { headline: "MONSOON PROOF GUARANTEE", surfaceOverride: "bg-[#EEF4FC]", accentOverride: "text-[#1E4B8A]" },
  "srv-ac-foam": { headline: "WHISPER-COLD AIRFLOW", surfaceOverride: "bg-[#EFF6FB]", accentOverride: "text-[#165A82]" },
  "srv-washer-repair": { headline: "QUIET DRUM BALANCE", surfaceOverride: "bg-[#F0EFF9]", accentOverride: "text-[#51438D]" },
  "srv-ro-service": {
    headline: "CRISP GLASS PRECISION",
    surfaceOverride: "bg-[#ECF7F9]",
    accentOverride: "text-[#0F5B6B]",
  },
  "srv-solar-maintenance": {
    headline: "PEAK SUNLIGHT HARVEST",
    surfaceOverride: "bg-[#FBF6EA]",
    accentOverride: "text-[#8A5A12]",
  },
  "srv-electrician-quick": { headline: "SAFE CIRCUIT PEACE", surfaceOverride: "bg-[#F9F1E6]", accentOverride: "text-[#80591A]" },
  "srv-plumbing-quick": { headline: "ZERO-LEAK CALM", surfaceOverride: "bg-[#EAF5F8]", accentOverride: "text-[#246071]" },
  "srv-smart-home": {
    headline: "ONE-TAP AMBIENT LIVING",
    surfaceOverride: "bg-[#F2F3FD]",
    accentOverride: "text-[#323A94]",
  },
  "srv-cctv": {
    headline: "DAY & NIGHT VIGILANCE",
    surfaceOverride: "bg-[#F0F4F8]",
    accentOverride: "text-[#244B6E]",
  },
  "srv-home-security": {
    headline: "KEYLESS ENTRY CONFIDENCE",
    surfaceOverride: "bg-[#F5F2FA]",
    accentOverride: "text-[#513485]",
  },
  "srv-native-ro": { headline: "TWO YEARS ZERO SERVICE", surfaceOverride: "bg-[#F1F2EF]", accentOverride: "text-[#343A35]" },
};

export function getCategoryCampaign(categorySlug: string): CampaignIdentity {
  return CATEGORY_CAMPAIGNS[categorySlug] ?? CATEGORY_CAMPAIGNS.native;
}

export function getServiceCampaign(service: ServiceItem): CampaignIdentity {
  const base = getCategoryCampaign(service.categorySlug);
  const override = SERVICE_CAMPAIGN_HEADLINES[service.id];
  if (!override) return base;
  return {
    ...base,
    headline: override.headline,
    surfaceBg: override.surfaceOverride ?? base.surfaceBg,
    accentText: override.accentOverride ?? base.accentText,
  };
}
