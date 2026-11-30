import type { RefObject } from "react";
import { HeroCard } from "./HeroCard";
import type { Project } from "@/types/project";

interface HeroTrackProps {
  projects: readonly Project[];
  activeIndex: number;
  trackRef: RefObject<HTMLDivElement | null>;
  onSelectProject: (href: string) => void;
  onFocusSlide: (index: number) => void;
}

export function HeroTrack({
  projects,
  activeIndex,
  trackRef,
  onSelectProject,
  onFocusSlide,
}: HeroTrackProps) {
  return (
    <div
      ref={trackRef}
      className="hero-track"
      role="group"
      aria-label="Slides"
      tabIndex={0}
    >
      {projects.map((project, index) => (
        <HeroCard
          key={project.slug}
          project={project}
          index={index}
          total={projects.length}
          isActive={index === activeIndex}
          onSelect={onSelectProject}
          onFocusSlide={onFocusSlide}
        />
      ))}
    </div>
  );
}
