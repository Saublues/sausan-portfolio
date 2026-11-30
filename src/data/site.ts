export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FactItem {
  label: string;
  value: string;
}

export const SITE = {
  wordmark: "Sausan Asma' Mufiidah",
  title: "Sausan Asma' Mufiidah | Software Engineering & Data Analytics",
  description:
    "Selected software engineering, computer vision, and decision-support business intelligence projects by Sausan Asma' Mufiidah.",
  email: "sausanasmam@gmail.com",
  resumeHref: "/files/cv-sausan-asma-mufiidah.pdf",
} as const;

export const NAV_LINKS: readonly NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "Archive", href: "/#archive" },
  { label: "About", href: "/#about" },
  { label: "Resume", href: SITE.resumeHref, external: true },
];

export const PRACTICE_COPY = {
  heading: "Practice",
  paragraphs: [
    "I study Software Engineering at IPB University, working where full-stack web systems and data analytics meet.",
    "Understanding how applications structure and write data at the database layer makes cleaning, warehouse modeling, and executive reporting far more reliable downstream.",
  ],
  facts: [
    { label: "Based in", value: "Bogor / Jakarta, Indonesia (UTC+7)" },
    {
      label: "Focus",
      value: "Node.js & Full-Stack Web, Backend APIs, Computer Vision, SQL & Power BI",
    },
    {
      label: "Web & Backend",
      value:
        "Node.js, Express.js, TypeScript, React, Next.js, Vite, Tailwind CSS, Three.js, FastAPI, Laravel, Supabase, Docker",
    },
    {
      label: "Data & Vision",
      value:
        "PostgreSQL, MySQL, SQLite, Power BI (DAX), Python (Pandas, scikit-learn, MediaPipe, OpenCV), R, ETL & Star Schema",
    },
    {
      label: "Recognition",
      value: "Best Speaker & Best Presentation IMBUSION 2025, AMCC 2026 National Finalist, 4x National Business Comptition Finalist",
    },
  ] satisfies FactItem[],
} as const;

export const CONTACT_LINKS: readonly NavItem[] = [
  { label: "sausanasmam@gmail.com", href: `mailto:${SITE.email}` },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sausan-asma",
    external: true,
  },
  { label: "GitHub", href: "https://github.com/Saublues", external: true },
  { label: "Resume", href: SITE.resumeHref, external: true },
];
