import type { ProjectTheme } from "./theme";

export interface ProjectSlide {
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
}

export interface ApproachStep {
  title: string;
  detail: string;
}

export interface ProjectOutcome {
  label: string;
  metric: string;
  description: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Project {
  slug: string;
  tier: "hero" | "archive";
  title: string;
  year: string;
  discipline: string;
  metadataLine: string;
  role: string;
  client: string;
  summary: string;
  cover: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  previewVideo?: string;
  theme?: ProjectTheme;
  links: ProjectLink[];
  context: string[];
  slides: ProjectSlide[];
  mobileSlides?: ProjectSlide[];
  approach: ApproachStep[];
  coreInsight: string;
  outcomes: ProjectOutcome[];
  stack: string[];
}
