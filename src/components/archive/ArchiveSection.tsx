"use client";

import { useState } from "react";
import { ArchivePreview } from "./ArchivePreview";
import { ArchiveRow } from "./ArchiveRow";
import type { Project } from "@/types/project";

interface ArchiveSectionProps {
  projects: readonly Project[];
}

export function ArchiveSection({ projects }: ArchiveSectionProps) {
  const [previewProject, setPreviewProject] = useState<Project>(projects[0]);

  return (
    <section
      id="archive"
      className="section-band editorial-surface deferred-section"
    >
      <div className="section-inner">
        <div className="section-header-row">
          <h2 className="t-section-heading">Selected Archive</h2>
          <p className="t-meta" style={{ color: "var(--paper-ink-muted)", margin: 0 }}>
            Additional full-stack, systems, and data mining work
          </p>
        </div>

        <div className="archive-grid">
          <ul className="archive-list">
            {projects.map((project) => (
              <ArchiveRow
                key={project.slug}
                project={project}
                onHighlight={setPreviewProject}
              />
            ))}
          </ul>

          <ArchivePreview project={previewProject} />
        </div>
      </div>
    </section>
  );
}
