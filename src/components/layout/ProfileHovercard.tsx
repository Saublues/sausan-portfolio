"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/site";

interface ProfileHovercardProps {
  id: string;
}

export function ProfileHovercard({ id }: ProfileHovercardProps) {
  useEffect(() => {
    if (
      typeof HTMLElement !== "undefined" &&
      !Object.hasOwn(HTMLElement.prototype, "popover")
    ) {
      void import("@oddbird/popover-polyfill");
    }

    if (
      typeof HTMLButtonElement !== "undefined" &&
      !("interestForElement" in HTMLButtonElement.prototype)
    ) {
      void import("interestfor");
    }
  }, []);

  const popoverProps = { popover: "hint" } as Record<string, string>;

  return (
    <div
      id={id}
      {...popoverProps}
      role="tooltip"
      className="profile-hovercard"
    >
      <Link href="/#about" className="hovercard-link">
        <div className="hovercard-photo-frame">
          <Image
            src="/images/sausan-portrait.webp"
            alt={`Portrait of ${SITE.wordmark}`}
            width={240}
            height={300}
            sizes="200px"
            loading="lazy"
            fetchPriority="low"
            className="hovercard-photo"
          />
        </div>
        <span className="t-meta hovercard-caption">About Sausan</span>
      </Link>
    </div>
  );
}
