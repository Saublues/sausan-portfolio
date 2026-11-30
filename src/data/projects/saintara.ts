import type { Project } from "@/types/project";

export const saintaraProject: Project = {
  slug: "saintara",
  tier: "archive",
  title: "Saintara",
  year: "2026",
  discipline: "Full-Stack Web",
  metadataLine: "Psychometric Platform, Laravel, 2026",
  role: "Full-Stack Web & Database Developer",
  client: "Qbest Institute, Psychometric Evaluation",
  summary:
    "Automated psychometric testing platform with instant scoring matrix and payment-activated test tokens for Qbest Institute.",
  cover: {
    src: "/images/projects/saintara-landing.webp",
    alt: "Saintara psychometric evaluation platform landing page",
    width: 1440,
    height: 900,
  },
  previewVideo: "/videos/archive/saintara.mp4",
  links: [],
  context: [
    "Saintara converts Qbest Institute's conventional psychological evaluations into a fully automated web testing experience with instant matrix reporting.",
    "Payment verification activates authenticated test tokens automatically while protecting exam session integrity against duplicate submissions.",
  ],
  slides: [
    {
      src: "/images/projects/saintara-1.jpg",
      alt: "Saintara interactive digital test sheet",
      title: "Interactive Test Sheet",
      caption:
        "Guided psychometric evaluation flow with progress state and question navigation.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/saintara-2.jpg",
      alt: "Saintara instant scoring matrix calculation",
      title: "Instant Score Matrix",
      caption: "Automated character scores calculated upon session submission.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/saintara-3.jpg",
      alt: "Saintara counselor character profile dashboard",
      title: "Counselor Analysis View",
      caption:
        "Psychological spectrum visualization supporting Qbest Institute counselor reviews.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/saintara-4.jpg",
      alt: "Saintara 3NF relational database architecture",
      title: "3NF Relational Schema",
      caption:
        "Normalized ERD blueprint and structured Laravel database migrations.",
      width: 1440,
      height: 900,
    },
  ],
  approach: [
    {
      title: "Automated Scoring Matrix",
      detail:
        "Implemented multi-dimensional psychometric scoring inside the Laravel service layer upon test completion.",
    },
    {
      title: "Session Integrity & Token Auth",
      detail:
        "Guarded participant answers with authenticated exam session tokens preventing duplicate submissions.",
    },
    {
      title: "3NF Migrations & Payment Activation",
      detail:
        "Structured normalized MySQL migrations linked directly to payment gateway token issuance.",
    },
  ],
  coreInsight:
    "Automating the scoring matrix at the Laravel service layer cut character assessment report release times from 48 hours to real time.",
  outcomes: [
    {
      label: "Report Latency",
      metric: "Instant",
      description: "Character evaluation reports publish immediately upon completion.",
    },
    {
      label: "Access Flow",
      metric: "Automated",
      description: "Payment completion triggers test token activation automatically.",
    },
    {
      label: "Data Integrity",
      metric: "3NF Schema",
      description: "Normalized, migration-backed Laravel relational structure.",
    },
  ],
  stack: ["React", "Laravel", "MySQL", "Payment Gateway", "OOP Architecture"],
};
