import type { Project } from "@/types/project";

export const jobPipelineProject: Project = {
  slug: "job-market-pipeline",
  tier: "archive",
  title: "Job Market Pipeline",
  year: "2026",
  discipline: "Data Engineering",
  metadataLine: "ETL & 95-Script Audit Suite, Python, 2026",
  role: "Data Engineer",
  client: "Southeast Asian Talent Intelligence Research",
  summary:
    "12,000+ Southeast Asian tech job listings ingested asynchronously and validated by a 95-script JSON Schema audit suite.",
  cover: {
    src: "/images/projects/pipeline.jpg",
    alt: "Job Market Pipeline telemetry and 95-script audit overview",
    width: 1440,
    height: 900,
  },
  previewVideo: "/videos/archive/job-pipeline.mp4",
  links: [],
  context: [
    "Southeast Asian job market listings suffer from obscured salary brackets, inconsistent role titles across Glints, Kalibrr, and JobStreet, and heavy duplication.",
    "Downstream analytics required strict data contracts converting messy unstructured vacancy text into audit-verified relational records.",
  ],
  slides: [
    {
      src: "/images/projects/pipeline.jpg",
      alt: "Asynchronous Python scraper throughput and JSON Schema audit telemetry",
      title: "ETL Telemetry & 95-Script Audit",
      caption:
        "Real-time parser throughput, JSON Schema verification gates, and automated deduplication logs.",
      width: 1440,
      height: 900,
    },
  ],
  approach: [
    {
      title: "Asynchronous Multi-Source Ingestion",
      detail:
        "Engineered rate-limited Python scrapers with rotating headers and pagination handling across 3 major regional platforms.",
    },
    {
      title: "95-Script Automated Data Audit Engine",
      detail:
        "Built automated validation gates checking salary bounds, null frequencies, and strict JSON Schema conformance.",
    },
    {
      title: "Taxonomy Normalization & Deduplication",
      detail:
        "Normalized 140+ job titles and localized currencies using regex tokenization and cosine similarity matching.",
    },
  ],
  coreInsight:
    "Over 68% of Junior data roles in Southeast Asia quietly required production ETL and SQL pipelining experience beyond basic dashboard reporting.",
  outcomes: [
    {
      label: "Schema Integrity",
      metric: "99.4%",
      description: "Verified pass rate across 95 automated data quality scripts.",
    },
    {
      label: "Volume",
      metric: "12,000+",
      description: "Deduplicated, normalized tech job records from 3 regional platforms.",
    },
    {
      label: "Speedup",
      metric: "4.2x",
      description: "Faster end-to-end ingestion through asynchronous batch scraping.",
    },
  ],
  stack: ["Python", "Pandas", "JSON Schema", "Data Audit", "ETL Architecture"],
};
