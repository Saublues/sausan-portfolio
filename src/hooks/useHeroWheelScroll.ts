"use client";

import { useEffect, useRef, type RefObject } from "react";
import {
  findNearestSlideIndex,
  getSlides,
  parkSlideSilently,
} from "@/utils/carouselLoop";

interface UseHeroWheelScrollOptions {
  stageRef: RefObject<HTMLElement | null>;
  trackRef: RefObject<HTMLDivElement | null>;
  count: number;
  onActiveChange: (index: number) => void;
  onSettledAnnounce: (index: number) => void;
}

/**
 * Free silky Lenis-like horizontal glide from vertical wheel input.
 * Stops naturally wherever the user stops—never forces snap-back to center.
 */
export function useHeroWheelScroll({
  stageRef,
  trackRef,
  count,
  onActiveChange,
  onSettledAnnounce,
}: UseHeroWheelScrollOptions): void {
  const forwardStepsRef = useRef(0);
  const lastIndexRef = useRef(0);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    let rafId = 0;
    let wheelTarget = track.scrollLeft;
    let isWheelGliding = false;

    const updateForwardSteps = (nextIdx: number) => {
      const prevIdx = lastIndexRef.current;
      if (nextIdx === prevIdx) return;
      const diff = (nextIdx - prevIdx + count) % count;
      if (diff > 0 && diff <= Math.floor(count / 2)) {
        forwardStepsRef.current = Math.min(count, forwardStepsRef.current + diff);
      } else {
        const back = count - diff;
        forwardStepsRef.current = Math.max(-count, forwardStepsRef.current - back);
      }
      lastIndexRef.current = nextIdx;
    };

    const reParkSilently = (anchorIdx: number) => {
      const slides = getSlides(track);
      const anchor = slides[anchorIdx];
      if (!anchor) return;
      if (track.style.getPropertyValue("--current") === String(anchorIdx)) return;

      const beforeLeft = track.scrollLeft;
      parkSlideSilently(track, anchor, String(anchorIdx), false);
      const delta = track.scrollLeft - beforeLeft;
      wheelTarget += delta;
    };

    const stepGlide = () => {
      const diff = wheelTarget - track.scrollLeft;
      if (Math.abs(diff) < 0.5) {
        track.scrollLeft = wheelTarget;
        isWheelGliding = false;
        rafId = 0;
        const nearest = findNearestSlideIndex(track);
        updateForwardSteps(nearest);
        reParkSilently(nearest);
        onActiveChange(nearest);
        onSettledAnnounce(nearest);
        return;
      }

      track.scrollLeft += diff * 0.11;
      const nearest = findNearestSlideIndex(track);
      updateForwardSteps(nearest);
      onActiveChange(nearest);

      const maxLeft = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft < 260 || maxLeft - track.scrollLeft < 260) {
        reParkSilently(nearest);
      }

      rafId = window.requestAnimationFrame(stepGlide);
    };

    const onWheel = (event: WheelEvent) => {
      if (window.scrollY > 8) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (event.deltaY === 0) return;

      const currentIdx = findNearestSlideIndex(track);
      const atEndAfterForward =
        currentIdx === count - 1 &&
        forwardStepsRef.current >= count - 1 &&
        !isWheelGliding;

      // After browsing through the gallery to the final card, scrolling down glides into Archive via Lenis
      if (event.deltaY > 0 && atEndAfterForward) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      if (!isWheelGliding) {
        isWheelGliding = true;
        wheelTarget = track.scrollLeft;
      }

      const maxLeft = Math.max(0, track.scrollWidth - track.clientWidth);
      wheelTarget = Math.max(0, Math.min(maxLeft, wheelTarget + event.deltaY * 1.05));

      if (!rafId) {
        rafId = window.requestAnimationFrame(stepGlide);
      }
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      stage.removeEventListener("wheel", onWheel);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [stageRef, trackRef, count, onActiveChange, onSettledAnnounce]);
}
