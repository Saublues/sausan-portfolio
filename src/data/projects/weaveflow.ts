import type { Project } from "@/types/project";

export const weaveflowProject: Project = {
  slug: "weaveflow-studio",
  tier: "archive",
  title: "WeaveFlow Studio",
  year: "2026",
  discipline: "Frontend & Design Systems",
  metadataLine: "Digital Engineering Agency, React, 2026",
  role: "Frontend Architect & UI Engineer",
  client: "WeaveFlow Digital Solutions",
  summary:
    "Digital engineering studio showcase built on a modular React and Vite architecture across multi-domain client systems.",
  cover: {
    src: "/images/projects/weaveflow-1.jpg",
    alt: "WeaveFlow Studio minimalist typographic hero",
    width: 1440,
    height: 900,
  },
  previewVideo: "/videos/archive/weaveflow.mp4",
  links: [],
  context: [
    "WeaveFlow Studio bridges technical systems engineering with restrained editorial presentation across diverse client domains.",
    "The platform houses full-stack web apps, serverless Google Sheets integrations, and Python CLI tools within an adaptive dark/light modular grid.",
  ],
  slides: [
    {
      src: "/images/projects/weaveflow-1.jpg",
      alt: "WeaveFlow Studio typographic hero and grid",
      title: "Studio Identity & Grid",
      caption:
        "Grotesque typography over an architectural grid with instantaneous light/dark theme switching.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/weaveflow-2.jpg",
      alt: "WeaveFlow multi-project client architecture gallery",
      title: "Multi-Domain Work Index",
      caption:
        "Client engagements spanning full-stack web, serverless APIs, and Python CLI automation.",
      width: 1440,
      height: 900,
    },
  ],
  approach: [
    {
      title: "Modular Component & Type System",
      detail:
        "Structured a disciplined React and Vite component foundation anchored by grotesque typography and adaptive grids.",
    },
    {
      title: "Cross-Domain Case Presentation",
      detail:
        "Unified web applications, serverless workflows, and terminal automation into one coherent showcase format.",
    },
    {
      title: "Responsive Light & Dark Theming",
      detail:
        "Implemented crisp CSS variable theme switching with zero layout jump and minimal runtime overhead.",
    },
  ],
  coreInsight:
    "Presenting software architecture with visual simplicity establishes immediate technical trust across startup and corporate clients.",
  outcomes: [
    {
      label: "Client Range",
      metric: "4+ Systems",
      description: "Covering full-stack web, serverless APIs, and Python CLI tooling.",
    },
    {
      label: "Theme System",
      metric: "Instant",
      description: "Responsive adaptive grid with smooth dark and light mode tokens.",
    },
    {
      label: "Performance",
      metric: "React & Vite",
      description: "Fast initial render via modular tree-shaken bundles.",
    },
  ],
  stack: ["React", "Vite", "Tailwind CSS", "Design Systems", "UI Engineering"],
};
