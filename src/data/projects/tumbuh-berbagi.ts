import type { Project } from "@/types/project";

export const tumbuhBerbagiProject: Project = {
  slug: "tumbuh-berbagi",
  tier: "archive",
  title: "Tumbuh Berbagi",
  year: "2026",
  discipline: "EdTech Systems",
  metadataLine: "Academic Information System, ERD/DFD, 2026",
  role: "Systems Analyst & Backend Developer",
  client: "Yayasan Tumbuh Berbagi, UTBK Mentoring",
  summary:
    "Academic information system and mentoring workflow for UTBK preparation built on formal ERD, DFD, and Laravel architecture.",
  cover: {
    src: "/images/projects/tumbuh-1.jpg",
    alt: "Tumbuh Berbagi public UTBK preparation portal",
    width: 1440,
    height: 900,
  },
  previewVideo: "/videos/archive/tumbuh-berbagi.mp4",
  links: [],
  context: [
    "Tumbuh Berbagi coordinates educational mentoring programs and Computer-Based Written Test (UTBK) preparation across scholarship students, mentors, and administrators.",
    "Built from formal business-process mapping, Use Case Diagrams, hierarchical DFDs, and normalized ERDs, to maintain consistent schedules and academic records.",
  ],
  slides: [
    {
      src: "/images/projects/tumbuh-1.jpg",
      alt: "Tumbuh Berbagi public landing portal",
      title: "Public Scholarship Portal",
      caption:
        "Program information, UTBK preparation overview, and role-based authentication entry.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/tumbuh-2.jpg",
      alt: "Tumbuh Berbagi student learning dashboard",
      title: "Student Learning Dashboard",
      caption:
        "Live UTBK countdown, mentoring calendar, active tryout modules, and score trend graphs.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/tumbuh-3.jpg",
      alt: "Tumbuh Berbagi admin operations portal",
      title: "Admin Operations & Telemetry",
      caption:
        "Centralized control over student cohorts, question banks, mentoring schedules, and tryout metrics.",
      width: 1440,
      height: 900,
    },
  ],
  approach: [
    {
      title: "Multi-Role Academic Workflows",
      detail:
        "Mapped clear interaction boundaries across scholarship students, mentors, and institution administrators.",
    },
    {
      title: "Formal Database & Process Modeling",
      detail:
        "Authored hierarchical Data Flow Diagrams (DFD), Use Case models, and normalized ERDs before writing backend code.",
    },
    {
      title: "Modular Laravel Service Layer",
      detail:
        "Implemented clean Laravel endpoints supporting mentoring schedules, question banks, and grade tracking.",
    },
  ],
  coreInsight:
    "Strict foundational mapping of ERD and Use Case diagrams from day one eliminated mentoring schedule redundancies and student grade inconsistencies.",
  outcomes: [
    {
      label: "Architecture",
      metric: "Full Spec",
      description: "Methodologically verified Use Case Diagrams, DFDs, and ERDs.",
    },
    {
      label: "Operations",
      metric: "Centralized",
      description: "Unified scheduling and grade tracking across student cohorts.",
    },
    {
      label: "Backend",
      metric: "Laravel",
      description: "Clean relational service architecture prepared for scale.",
    },
  ],
  stack: ["System Architecture", "Laravel", "ERD / DFD", "Use Case Modeling", "MySQL"],
};
