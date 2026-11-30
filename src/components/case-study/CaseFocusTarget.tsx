"use client";

import { useEffect } from "react";

export function CaseFocusTarget() {
  useEffect(() => {
    const heading = document.getElementById("case-heading");
    heading?.focus({ preventScroll: true });
  }, []);

  return null;
}
