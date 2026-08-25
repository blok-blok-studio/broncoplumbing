"use client";

import { PHONE_HREF } from "@/config/site";
import { trackCallConversion } from "@/lib/tracking";

/**
 * Phone link that reports the tap to Google Ads before handing off to the
 * dialler.
 *
 * Used on the paid-campaign pages, where an untracked call is a conversion the
 * campaign never learns about. Nothing here blocks navigation: gtag's beacon
 * transport survives the page going away, so the tel: handoff is unaffected
 * whether or not the tag is configured.
 */
export function CallLink({
  source,
  className,
  children,
  ariaLabel,
}: {
  source: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href={PHONE_HREF}
      className={className}
      aria-label={ariaLabel}
      onClick={() => trackCallConversion(source)}
    >
      {children}
    </a>
  );
}
