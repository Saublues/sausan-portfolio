"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/types/project";

interface ArchivePreviewProps {
  project: Project;
}

export function ArchivePreview({ project }: ArchivePreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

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
  }, [project.slug]);

  return (
    <aside
      className="archive-preview-panel"
      aria-label="Selected archive preview"
    >
      <figure className="case-figure">
        <div className="archive-preview-frame">
          {project.previewVideo ? (
            <>
              <video
                key={project.slug}
                ref={videoRef}
                className="archive-preview-img hero-media-video"
                autoPlay
                muted
                loop
                playsInline
                disablePictureInPicture
                preload="metadata"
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
                loading="lazy"
                className="archive-preview-img hero-media-fallback"
              />
            </>
          ) : (
            <img
              key={project.slug}
              src={project.cover.src}
              alt={project.cover.alt}
              width={960}
              height={600}
              loading="lazy"
              className="archive-preview-img"
            />
          )}
        </div>
        <figcaption
          className="t-meta"
          style={{ color: "var(--paper-ink-muted)" }}
        >
          {project.client}
        </figcaption>
      </figure>
    </aside>
  );
}
