"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return activeLenis;
}

export function smoothScrollTo(targetY: number, immediate = false): void {
  if (activeLenis) {
    activeLenis.scrollTo(targetY, { immediate });
    return;
  }
  window.scrollTo({
    top: targetY,
    behavior: immediate ? "auto" : "smooth",
  });
}

export function useLenis(): void {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    activeLenis = lenis;

    return () => {
      lenis.destroy();
      if (activeLenis === lenis) activeLenis = null;
    };
  }, []);
}
