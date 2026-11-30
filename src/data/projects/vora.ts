import { PROJECT_THEMES } from "@/data/themes";
import type { Project } from "@/types/project";

export const voraProject: Project = {
  slug: "vora",
  tier: "hero",
  title: "Vora",
  year: "2026",
  discipline: "Interior E-Commerce",
  metadataLine: "Interior E-Commerce, 2026",
  role: "Full-Stack Web Developer & UI Engineer",
  client: "Contemporary Furniture Brand, Interior Catalog",
  summary:
    "Contemporary furniture storefront built for calm material inspection, instant catalog filtering, and reactive cart orchestration.",
  cover: {
    src: "/images/projects/vora-1.jpg",
    alt: "Vora contemporary furniture storefront hero showcase",
    width: 1440,
    height: 900,
  },
  previewVideo: "/videos/hero/vora.mp4",
  theme: PROJECT_THEMES.vora,
  links: [],
  context: [
    "Vora is an e-commerce platform dedicated to contemporary furniture and interior architecture, designed around clear visual inspection rather than marketplace clutter.",
    "Because high-value interior objects require confidence in finish, density, and dimensions, the storefront pairs editorial product photography with instant filtering and zero-refresh edition selection.",
  ],
  slides: [
    {
      src: "/images/projects/vora-1.jpg",
      alt: "Vora dark editorial furniture hero display",
      title: "Editorial Storefront Entry",
      caption:
        "Dark-toned architectural hero with restrained navigation and direct entry into curated collections.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/vora-2.jpg",
      alt: "Vora filterable contemporary furniture catalog",
      title: "Filterable Catalog",
      caption:
        "Live search and instant category narrowing across Chairs, Tables, Storage, Seating, Lighting, and Sofas.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/vora-3.jpg",
      alt: "Vora furniture product grid and quick acquire view",
      title: "Curated Collection Grid",
      caption:
        "Minimalist object cards surfacing material specifications alongside immediate acquisition controls.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/vora-4.jpg",
      alt: "Vora detailed product specifications and material living page",
      title: "Material Specifications & Checkout",
      caption:
        "Interactive edition switching, construction density specifications, and reactive cart totals.",
      width: 1440,
      height: 900,
    },
  ],
  approach: [
    {
      title: "Editorial Catalog Architecture",
      detail:
        "Built a quiet React storefront giving room photography, proportions, and material details room to breathe.",
    },
    {
      title: "Reactive Variant & Cart State",
      detail:
        "Implemented instant edition updates, quantity controls, and real-time order estimation with zero page refreshes.",
    },
    {
      title: "Laravel Inventory & Order Schema",
      detail:
        "Structured Laravel backend logic and relational inventory tables to manage catalog variants and checkout mutations.",
    },
  ],
  coreInsight:
    "Stripping away marketplace noise lets high-value furniture specifications, dimensions, finishes, and construction density carry the buying decision.",
  outcomes: [
    {
      label: "Commerce Flows",
      metric: "4 Core Views",
      description:
        "Editorial showcase, live-filter catalog, quick-acquire grid, and detailed specification page.",
    },
    {
      label: "Cart State",
      metric: "Instant",
      description:
        "Zero-refresh variant selection, quantity updates, and live pricing calculations.",
    },
    {
      label: "Backend Core",
      metric: "Laravel",
      description:
        "Normalized inventory catalog management and order transaction schema.",
    },
  ],
  stack: ["React", "Laravel", "Tailwind CSS", "MySQL", "E-Commerce Architecture"],
};
