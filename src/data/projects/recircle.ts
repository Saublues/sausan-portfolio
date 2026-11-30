import { PROJECT_THEMES } from "@/data/themes";
import type { Project } from "@/types/project";

export const recircleProject: Project = {
  slug: "recircle",
  tier: "hero",
  title: "ReCircle Marketplace",
  year: "2026",
  discipline: "Full-Stack Web & Mobile",
  metadataLine: "Full-Stack Web & Mobile, 2026",
  role: "Full-Stack Web & API Developer",
  client: "University Preloved Marketplace, Sustainable Commerce",
  summary:
    "Mobile-first university preloved marketplace across Web and App with Student ID verification, Laravel REST APIs, and Midtrans webhooks.",
  cover: {
    src: "/images/projects/recircle-web-1.jpg",
    alt: "ReCircle university preloved marketplace web interface",
    width: 1440,
    height: 900,
  },
  previewVideo: "/videos/hero/recircle.mp4",
  theme: PROJECT_THEMES.recircle,
  links: [
    {
      label: "Live site",
      href: "https://frontend-recircle-seven.vercel.app/",
      external: true,
    },
  ],
  context: [
    "ReCircle is a dual-platform preloved marketplace (Web and Mobile App) built specifically for university students to buy and sell verified second-hand goods safely on campus.",
    "Designed mobile-first with Student ID (KTM) seller verification, instant stock reservation for unique listings, flexible COD/parcel checkout, and decoupled backend payment automation.",
  ],
  slides: [
    {
      src: "/images/projects/recircle-web-1.jpg",
      alt: "ReCircle desktop web storefront landing page",
      title: "Web Storefront & Curation",
      caption:
        "Curated student preloved marketplace with instant category discovery and verified campus listings.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/recircle-web-2.jpg",
      alt: "ReCircle Student ID KTM seller verification flow",
      title: "Student ID Seller Verification",
      caption:
        "Campus identity verification based on Student ID (KTM) uploads for trusted peer transactions.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/recircle-web-3.jpg",
      alt: "ReCircle wishlist and saved items state",
      title: "Wishlist Management",
      caption: "Saved preloved items with instant client state synchronization.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/recircle-web-4.jpg",
      alt: "ReCircle multi-item cart and order checkout flow",
      title: "Multi-Item Cart & Order Flow",
      caption:
        "Stock-reserved cart orchestration before Midtrans payment gateway handoff.",
      width: 1440,
      height: 900,
    },
  ],
  mobileSlides: [
    {
      src: "/images/recircle-mobile/mobile-1-home.jpg",
      alt: "ReCircle mobile app home feed",
      title: "Mobile Home Feed",
      caption: "Rapid category navigation and student preloved discovery feed.",
      width: 540,
      height: 1120,
    },
    {
      src: "/images/recircle-mobile/mobile-2-products.jpg",
      alt: "ReCircle mobile seller product management",
      title: "Seller Inventory",
      caption: "Active listings, drafts, and archived preloved stock control.",
      width: 540,
      height: 1120,
    },
    {
      src: "/images/recircle-mobile/mobile-3-store.jpg",
      alt: "ReCircle mobile store metrics dashboard",
      title: "Store Metrics Hub",
      caption: "Sales counters, active orders, price offers, and seller wallet.",
      width: 540,
      height: 1120,
    },
    {
      src: "/images/recircle-mobile/mobile-4-checkout.jpg",
      alt: "ReCircle mobile checkout with COD and shipping",
      title: "Mobile Checkout",
      caption: "Campus meet-up (COD) or parcel shipping with instant totals.",
      width: 540,
      height: 1120,
    },
    {
      src: "/images/recircle-mobile/mobile-5-profile.jpg",
      alt: "ReCircle verified student profile and order tracking",
      title: "Profile & Order Tracking",
      caption: "Verified student status and live transaction tracking.",
      width: 540,
      height: 1120,
    },
  ],
  approach: [
    {
      title: "Stock-Reserved Checkout Flow",
      detail:
        "Built instant inventory reservation during multi-item checkout to prevent duplicate orders of one-of-a-kind items.",
    },
    {
      title: "Logistics & Shipping APIs",
      detail:
        "Integrated package-weight and buyer-coordinate shipping endpoints alongside zero-fee campus COD.",
    },
    {
      title: "Laravel REST API & Midtrans Webhooks",
      detail:
        "Decoupled backend handling automated Midtrans payment confirmation webhooks directly into MySQL.",
    },
  ],
  coreInsight:
    "Decoupling the mobile-first React frontend from the Laravel REST API keeps checkout fast while isolating stock integrity and Midtrans webhook verification on the server.",
  outcomes: [
    {
      label: "Surface",
      metric: "Web & App",
      description:
        "Mobile-first architecture spanning desktop storefront and 5 mobile workflows.",
    },
    {
      label: "Verification",
      metric: "Real-Time",
      description:
        "Automated payment reconciliation through Midtrans webhook callbacks.",
    },
    {
      label: "Architecture",
      metric: "REST API",
      description:
        "Clean Laravel service separation across business logic and relational data.",
    },
  ],
  stack: ["React", "Laravel REST API", "Midtrans", "MySQL", "Tailwind CSS"],
};
