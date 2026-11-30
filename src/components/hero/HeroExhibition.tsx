"use client";

import { useCallback, useRef, useState } from "react";
import { FilmstripNav } from "./FilmstripNav";
import { HeroTrack } from "./HeroTrack";
import { useHeroKeyboard } from "@/hooks/useHeroKeyboard";
import { useHeroWheelScroll } from "@/hooks/useHeroWheelScroll";
import { useLoopingCarousel } from "@/hooks/useLoopingCarousel";
import { useViewTransition } from "@/hooks/useViewTransition";
import type { Project } from "@/types/project";

interface HeroExhibitionProps {
  projects: readonly Project[];
}

export function HeroExhibition({ projects }: HeroExhibitionProps) {
  const stageRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusText, setStatusText] = useState("");

  const handleActiveChange = useCallback((nextIndex: number) => {
    setActiveIndex(nextIndex);
  }, []);

  const handleSettledAnnounce = useCallback(
    (settledIndex: number) => {
      const item = projects[settledIndex];
      if (!item) return;
      setStatusText(
        `Slide ${settledIndex + 1} of ${projects.length}: ${item.title}`
      );
    },
    [projects]
  );

  const { scrollByVisualStep, jumpToIndex } = useLoopingCarousel({
    trackRef,
    count: projects.length,
    onActiveChange: handleActiveChange,
    onSettledAnnounce: handleSettledAnnounce,
  });

  const handleStep = useCallback(
    (direction: -1 | 1) => {
      scrollByVisualStep(direction);
    },
    [scrollByVisualStep]
  );

  const handleFocusSlide = useCallback(
    (index: number) => {
      const prevIdx = (activeIndex - 1 + projects.length) % projects.length;
      const nextIdx = (activeIndex + 1) % projects.length;
      if (index === prevIdx) {
        scrollByVisualStep(-1);
      } else if (index === nextIdx) {
        scrollByVisualStep(1);
      } else {
        jumpToIndex(index);
      }
    },
    [activeIndex, projects.length, scrollByVisualStep, jumpToIndex]
  );

  useHeroWheelScroll({
    stageRef,
    trackRef,
    count: projects.length,
    onActiveChange: handleActiveChange,
    onSettledAnnounce: handleSettledAnnounce,
  });

  useHeroKeyboard({ onStep: handleStep });
  const navigateWithTransition = useViewTransition();

  return (
    <section
      id="work"
      ref={stageRef}
      className="hero-stage"
      aria-roledescription="carousel"
      aria-label="Featured projects"
    >
      <div className="hero-carousel-shell">
        <HeroTrack
          projects={projects}
          activeIndex={activeIndex}
          trackRef={trackRef}
          onSelectProject={navigateWithTransition}
          onFocusSlide={handleFocusSlide}
        />
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {statusText}
      </p>

      <FilmstripNav
        projects={projects}
        activeIndex={activeIndex}
        onJump={jumpToIndex}
      />
    </section>
  );
}
