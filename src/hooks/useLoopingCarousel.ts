"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import {
  centerOffsetForSlide,
  findNearestSlideIndex,
  getSlides,
  getVisualSlides,
  parkSlideSilently,
} from "@/utils/carouselLoop";

interface UseLoopingCarouselOptions {
  trackRef: RefObject<HTMLDivElement | null>;
  count: number;
  onActiveChange: (index: number) => void;
  onSettledAnnounce: (index: number) => void;
}

export function useLoopingCarousel({
  trackRef,
  count,
  onActiveChange,
  onSettledAnnounce,
}: UseLoopingCarouselOptions) {
  const settledIndexRef = useRef(0);
  const pendingTargetRef = useRef<number | null>(null);
  const pendingTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );
  const userInitiatedRef = useRef(false);

  const prefersReduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const schedulePendingClear = useCallback(() => {
    if (pendingTimerRef.current) clearTimeout(pendingTimerRef.current);
    pendingTimerRef.current = setTimeout(() => {
      pendingTargetRef.current = null;
    }, 650);
  }, []);

  const scrollByVisualStep = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      if (!track) return;

      const slides = getSlides(track);
      const baseIndex = pendingTargetRef.current ?? findNearestSlideIndex(track);
      const baseSlide = slides[baseIndex];
      if (!baseSlide) return;

      // Ensure neighbors exist on both sides before stepping
      parkSlideSilently(track, baseSlide, String(baseIndex), false);

      const visual = getVisualSlides(track);
      const visualPos = visual.indexOf(baseSlide);
      const targetSlide = visual[visualPos + direction];
      if (!targetSlide) return;

      const targetIndex = slides.indexOf(targetSlide);
      pendingTargetRef.current = targetIndex;
      userInitiatedRef.current = true;
      onActiveChange(targetIndex);
      schedulePendingClear();

      track.scrollBy({
        left: centerOffsetForSlide(track, targetSlide),
        behavior: prefersReduced() ? "auto" : "smooth",
      });
    },
    [trackRef, onActiveChange, schedulePendingClear]
  );

  const jumpToIndex = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      if (!track) return;
      const slides = getSlides(track);
      const currentIdx = findNearestSlideIndex(track);
      const targetSlide = slides[targetIndex];
      if (!targetSlide) return;

      parkSlideSilently(track, slides[currentIdx], null, false);

      pendingTargetRef.current = targetIndex;
      userInitiatedRef.current = true;
      onActiveChange(targetIndex);
      schedulePendingClear();

      track.scrollBy({
        left: centerOffsetForSlide(track, targetSlide),
        behavior: prefersReduced() ? "auto" : "smooth",
      });
    },
    [trackRef, onActiveChange, schedulePendingClear]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (!CSS.supports("order: sibling-count()")) {
      track.style.setProperty("--children-count", String(count));
    }

    // Initial silent park: puts last slide on the left and centers slide 0 instantaneously
    const initialSlides = getSlides(track);
    if (initialSlides.length >= 3) {
      track.style.scrollBehavior = "auto";
      track.style.setProperty("--current", "0");
      track.scrollLeft += centerOffsetForSlide(track, initialSlides[0]);
      track.style.removeProperty("scroll-behavior");
    }

    let rafId = 0;
    let debounceTimer: ReturnType<typeof setTimeout> | undefined;

    const handleSettle = () => {
      const settledIdx = findNearestSlideIndex(track);
      pendingTargetRef.current = null;
      if (pendingTimerRef.current) clearTimeout(pendingTimerRef.current);

      const slides = getSlides(track);
      const currentProp = track.style.getPropertyValue("--current");
      if (currentProp !== String(settledIdx) && slides[settledIdx]) {
        parkSlideSilently(track, slides[settledIdx], String(settledIdx), false);
      }

      onActiveChange(settledIdx);
      if (userInitiatedRef.current && settledIdx !== settledIndexRef.current) {
        settledIndexRef.current = settledIdx;
        onSettledAnnounce(settledIdx);
      } else {
        settledIndexRef.current = settledIdx;
      }
    };

    const supportsScrollEnd = "onscrollend" in window;

    const onScroll = () => {
      if (pendingTargetRef.current === null) {
        userInitiatedRef.current = true;
        if (!rafId) {
          rafId = window.requestAnimationFrame(() => {
            rafId = 0;
            onActiveChange(findNearestSlideIndex(track));
          });
        }
      }

      if (!supportsScrollEnd) {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(handleSettle, 140);
      }
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettle);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (debounceTimer) clearTimeout(debounceTimer);
      if (pendingTimerRef.current) clearTimeout(pendingTimerRef.current);
      track.removeEventListener("scroll", onScroll);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettle);
      }
    };
  }, [trackRef, count, onActiveChange, onSettledAnnounce]);

  return { scrollByVisualStep, jumpToIndex };
}
