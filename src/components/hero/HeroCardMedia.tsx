"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/types/project";

interface HeroCardMediaProps {
  project: Project;
  index: number;
  total: number;
  isActive: boolean;
}

export function HeroCardMedia({
  project,
  index,
  total,
  isActive,
}: HeroCardMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isLcp = index === 0;
  const isInitiallyVisiblePeek = index === 1 || index === total - 1;
  const isOffscreenSlide = !isLcp && !isInitiallyVisiblePeek;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (mq.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    syncPlayback();
    mq.addEventListener("change", syncPlayback);
    return () => mq.removeEventListener("change", syncPlayback);
  }, []);

  return (
    <div
      className="hero-media-frame"
      data-reveal={isLcp ? "true" : undefined}
      style={
        isActive
          ? { viewTransitionName: "active-project-media" }
          : undefined
      }
    >
      {project.previewVideo ? (
        <>
          <video
            ref={videoRef}
            className="hero-media-img hero-media-video"
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            preload={isOffscreenSlide ? "metadata" : "auto"}
            poster={project.cover.src}
            width={960}
            height={600}
            aria-label={project.cover.alt}
          >
            <source src={project.previewVideo} type="video/mp4" />
          </video>
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            width={960}
            height={600}
            loading={isOffscreenSlide ? "lazy" : "eager"}
            fetchPriority={isLcp ? "high" : isOffscreenSlide ? "low" : undefined}
            decoding={isLcp ? "sync" : "async"}
            className="hero-media-img hero-media-fallback"
          />
        </>
      ) : (
        <img
          src={project.cover.src}
          alt={project.cover.alt}
          width={960}
          height={600}
          loading={isOffscreenSlide ? "lazy" : "eager"}
          fetchPriority={isLcp ? "high" : isOffscreenSlide ? "low" : undefined}
          decoding={isLcp ? "sync" : "async"}
          className="hero-media-img"
        />
      )}
    </div>
  );
}
