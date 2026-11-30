"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";

export function useViewTransition() {
  const router = useRouter();

  return useCallback(
    (href: string) => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };

      if (reduced || typeof doc.startViewTransition !== "function") {
        router.push(href);
        return;
      }

      doc.startViewTransition(() => {
        router.push(href);
      });
    },
    [router]
  );
}
