"use client";

import Link from "next/link";
import type { Project } from "@/types/project";

interface ArchiveRowProps {
  project: Project;
  onHighlight: (project: Project) => void;
}

export function ArchiveRow({ project, onHighlight }: ArchiveRowProps) {
  return (
    <li className="archive-row">
      <Link
        href={`/work/${project.slug}`}
        className="archive-row-link"
        onMouseEnter={() => onHighlight(project)}
        onFocus={() => onHighlight(project)}
      >
        <span className="archive-row-title">{project.title}</span>
        <span className="archive-row-meta t-meta">
          <span>{project.discipline}</span>
          <span>{project.year}</span>
        </span>
        <span className="t-body archive-row-summary">{project.summary}</span>
      </Link>
    </li>
  );
}
