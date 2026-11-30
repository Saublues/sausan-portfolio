"use client";

import type { CSSProperties, MouseEvent } from "react";
import Link from "next/link";
import { HeroCardMedia } from "./HeroCardMedia";
import { HeroCardMeta } from "./HeroCardMeta";
import { NEUTRAL_THEME } from "@/data/themes";
import type { Project } from "@/types/project";

interface HeroCardProps {
  project: Project;
  index: number;
  total: number;
  isActive: boolean;
  onSelect: (href: string) => void;
  onFocusSlide: (index: number) => void;
}

export function HeroCard({
  project,
  index,
  total,
  isActive,
  onSelect,
  onFocusSlide,
}: HeroCardProps) {
  const href = `/work/${project.slug}`;
  const shadowTint = project.theme?.shadowTint ?? NEUTRAL_THEME.shadowTint;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    if (!isActive) {
      onFocusSlide(index);
      return;
    }
    onSelect(href);
  };

  return (
    <article
      className="hero-card"
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      data-hero-card
      data-hero-index={index}
      data-active={isActive ? "true" : "false"}
      style={{ "--card-shadow": shadowTint } as CSSProperties}
    >
      <Link
        href={href}
        onClick={handleClick}
        className="hero-card-link"
        aria-label={project.title}
      >
        <HeroCardMeta project={project} isPrimaryHeading={index === 0} />
        <HeroCardMedia
          project={project}
          index={index}
          total={total}
          isActive={isActive}
        />
      </Link>
    </article>
  );
}
