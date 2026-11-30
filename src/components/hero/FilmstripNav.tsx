"use client";

import Image from "next/image";
import type { Project } from "@/types/project";

interface FilmstripNavProps {
  projects: readonly Project[];
  activeIndex: number;
  onJump: (index: number) => void;
}

export function FilmstripNav({
  projects,
  activeIndex,
  onJump,
}: FilmstripNavProps) {
  return (
    <nav aria-label="Choose a project" className="filmstrip-nav">
      <ul className="filmstrip-list">
        {projects.map((project, index) => (
          <li key={project.slug}>
            <button
              type="button"
              className="filmstrip-btn"
              aria-label={`Go to ${project.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => onJump(index)}
            >
              <span className="filmstrip-thumb-wrap">
                <Image
                  src={project.cover.src}
                  alt=""
                  width={84}
                  height={52}
                  sizes="48px"
                  loading="lazy"
                  className="filmstrip-thumb"
                />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
