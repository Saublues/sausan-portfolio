import Link from "next/link";
import { ProfileHovercard } from "./ProfileHovercard";
import { SITE } from "@/data/site";

const PROFILE_CARD_ID = "sausan-profile-card";

export function PixelWordmark() {
  const interestProps = { interestfor: PROFILE_CARD_ID } as Record<
    string,
    string
  >;

  return (
    <>
      <Link
        href="/#about"
        {...interestProps}
        aria-describedby={PROFILE_CARD_ID}
        className="t-pixel-wordmark wordmark-trigger"
      >
        {SITE.wordmark}
      </Link>
      <ProfileHovercard id={PROFILE_CARD_ID} />
    </>
  );
}
