import { PROJECT_THEMES } from "@/data/themes";
import type { Project } from "@/types/project";

export const olistBiProject: Project = {
  slug: "olist-bi",
  tier: "hero",
  title: "Olist E-Commerce BI",
  year: "2026",
  discipline: "Data & Business Intelligence",
  metadataLine: "Data & Business Intelligence, 2026",
  role: "Data Analyst & BI Warehouse Architect",
  client: "Brazilian Marketplace Operations, 99,441 Orders",
  summary:
    "Five-page Power BI decision suite over 99,441 marketplace orders, modeled on a PostgreSQL star schema and cross-checked in SQL.",
  cover: {
    src: "/images/projects/olist-bi-cover.png",
    alt: "Olist E-Commerce five-page Power BI decision-support case study cover",
    width: 1440,
    height: 900,
  },
  previewVideo: "/videos/hero/olist-bi.mp4",
  theme: PROJECT_THEMES["olist-bi"],
  links: [
    {
      label: "Case study PDF (17 slides)",
      href: "/files/olist-ecommerce-bi-suite.pdf",
      external: true,
    },
  ],
  context: [
    "Spanning 99,441 orders (96,478 delivered) across 93,358 unique customers, this five-page Power BI suite addresses executive growth, category concentration, customer retention, delivery friction, and payment reconciliation.",
    "Because Olist mixes order-level and item-level grains, splits orders across sellers, and stops in August 2018, every KPI was modeled on a normalized PostgreSQL star schema and reconciled against SQL at grand-total and dimensional levels.",
  ],
  slides: [
    {
      src: "/images/projects/olist-bi-cover.png",
      alt: "Olist executive case study summary cover",
      title: "Executive Case Study Overview",
      caption:
        "R$7.22M Net GMV (Jan–Aug 2018), +139.9% YoY order volume growth, and 0.85% failed-order rate.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/olist-bi-flow.png",
      alt: "PostgreSQL star schema and DAX semantic layer flow diagram",
      title: "Warehouse & Semantic Architecture",
      caption:
        "Raw CSV ingestion to PostgreSQL staging, normalized star schema with single active date path, and DAX semantic layer.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/olist.jpg",
      alt: "Olist five-page Power BI executive dashboard interface",
      title: "Five-Page Executive Dashboard",
      caption:
        "Decision views mapping category concentration, regional fulfillment bottlenecks, and cohort retention dynamics.",
      width: 1440,
      height: 900,
    },
  ],
  approach: [
    {
      title: "PostgreSQL Star Schema Modeling",
      detail:
        "Normalized raw CSV staging tables into fact and dimension tables enforcing a single active date path to prevent ambiguous time filters.",
    },
    {
      title: "DAX Cohort & Equal-Period YoY Logic",
      detail:
        "Authored cohort retention using USERELATIONSHIP and symmetry-guarded Jan–Aug YoY comparisons via TREATAS.",
    },
    {
      title: "Dimensional SQL Cross-Validation",
      detail:
        "Reconciled every KPI against reference SQL; diagnosed and resolved a filter-propagation bug across 9 measures using bidirectional cross-filtering.",
    },
  ],
  coreInsight:
    "Customer retention stays structurally flat at 3% regardless of review scores or delivery speed, making acquisition rather than SLA spend the primary revenue lever.",
  outcomes: [
    {
      label: "Orders Validated",
      metric: "99,441",
      description:
        "96,478 delivered orders across 93,358 unique customers cross-checked in SQL.",
    },
    {
      label: "2018 Net GMV",
      metric: "R$7.22M",
      description:
        "Jan–Aug Net GMV analyzed across 71 product categories and 26 Brazilian states.",
    },
    {
      label: "Documentation",
      metric: "17 Slides",
      description:
        "Full technical defense covering schema DDL, DAX logic, and dimensional QA.",
    },
  ],
  stack: ["PostgreSQL", "Power BI", "DAX", "SQL", "Star Schema", "Statistical QA"],
};
