export function getSlides(track: HTMLElement): HTMLElement[] {
  return Array.from(track.querySelectorAll<HTMLElement>("[data-hero-card]"));
}

export function getVisualSlides(track: HTMLElement): HTMLElement[] {
  return getSlides(track).sort(
    (a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left
  );
}

export function findNearestSlideIndex(track: HTMLElement): number {
  const slides = getSlides(track);
  const trackRect = track.getBoundingClientRect();
  const trackCenter = trackRect.left + trackRect.width / 2;

  let nearest = 0;
  let bestDist = Infinity;

  slides.forEach((slide, idx) => {
    const rect = slide.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const dist = Math.abs(center - trackCenter);
    if (dist < bestDist) {
      bestDist = dist;
      nearest = idx;
    }
  });

  return nearest;
}

export function centerOffsetForSlide(
  track: HTMLElement,
  slide: HTMLElement
): number {
  const trackRect = track.getBoundingClientRect();
  const slideRect = slide.getBoundingClientRect();
  const trackCenter = trackRect.left + trackRect.width / 2;
  const slideCenter = slideRect.left + slideRect.width / 2;
  return slideCenter - trackCenter;
}

export function parkSlideSilently(
  track: HTMLElement,
  anchorSlide: HTMLElement,
  nextCurrentValue: string | null,
  lockOverflow: boolean
): void {
  const beforeLeft = anchorSlide.getBoundingClientRect().left;

  track.style.scrollBehavior = "auto";
  track.style.scrollSnapType = "none";
  if (lockOverflow) track.style.overflowX = "hidden";

  if (nextCurrentValue === null) {
    track.style.removeProperty("--current");
  } else {
    track.style.setProperty("--current", nextCurrentValue);
  }

  const afterLeft = anchorSlide.getBoundingClientRect().left;
  const delta = afterLeft - beforeLeft;
  if (Math.abs(delta) > 0.5) {
    track.scrollLeft += delta;
  }

  track.style.removeProperty("scroll-snap-type");
  track.style.removeProperty("scroll-behavior");

  if (lockOverflow) {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        track.style.removeProperty("overflow-x");
      });
    });
  }
}
