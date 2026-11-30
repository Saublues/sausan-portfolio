"use client";

import { useEffect, useRef } from "react";

interface CaseVideoPreviewProps {
  videoSrc: string;
  posterSrc: string;
  alt: string;
}

export function CaseVideoPreview({
  videoSrc,
  posterSrc,
  alt,
}: CaseVideoPreviewProps) {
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
  }, []);

  return (
    <div
      className="case-figure-frame case-video-frame"
      style={{ viewTransitionName: "active-project-media" }}
    >
      <video
        ref={videoRef}
        className="case-video-el hero-media-video"
        autoPlay
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="auto"
        poster={posterSrc}
        width={960}
        height={600}
        aria-label={alt}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      <img
        src={posterSrc}
        alt={alt}
        width={960}
        height={600}
        loading="eager"
        fetchPriority="high"
        decoding="sync"
        className="case-video-el hero-media-fallback"
      />
    </div>
  );
}
