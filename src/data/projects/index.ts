import { amesHousingProject } from "./ames-housing";
import { jobPipelineProject } from "./job-pipeline";
import { olistBiProject } from "./olist-bi";
import { recircleProject } from "./recircle";
import { saintaraProject } from "./saintara";
import { threatlensProject } from "./threatlens";
import { tumbuhBerbagiProject } from "./tumbuh-berbagi";
import { unslouchProject } from "./unslouch";
import { visensaProject } from "./visensa";
import { voraProject } from "./vora";
import { weaveflowProject } from "./weaveflow";
import type { Project } from "@/types/project";

export const HERO_PROJECTS: readonly Project[] = [
  threatlensProject,
  visensaProject,
  voraProject,
  unslouchProject,
  olistBiProject,
  recircleProject,
];

export const ARCHIVE_PROJECTS: readonly Project[] = [
  saintaraProject,
  tumbuhBerbagiProject,
  weaveflowProject,
  jobPipelineProject,
  amesHousingProject,
];

export const ALL_PROJECTS: readonly Project[] = [
  ...HERO_PROJECTS,
  ...ARCHIVE_PROJECTS,
];

export function getProjectBySlug(slug: string): Project | undefined {
  return ALL_PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = ALL_PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) return ALL_PROJECTS[0];
  return ALL_PROJECTS[(index + 1) % ALL_PROJECTS.length];
}
