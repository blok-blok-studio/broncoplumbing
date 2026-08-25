"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackCallConversion } from "@/lib/tracking";

/**
 * Site-wide click tracking for Google Ads and GA4.
 *
 * One delegated listener on the document rather than a handler per button, so
 * every link and button on every page is covered, including ones added later,
 * with no wiring at the call site.
 *
 * Two kinds of event come out of this:
 *   - `cta_click`, on any link or button, carrying a readable label
 *   - the phone conversion, on any tel: link anywhere on the site
 *
 * This is the only place a call conversion fires. Per-link onClick handlers
 * were tried first and proved unreliable, which silently cost the conversion
 * on exactly the CTAs the paid campaign depends on.
 */
export function ClickTracking() {
  const pathname = usePathname();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const el = target?.closest?.("a, button") as HTMLElement | null;
      if (!el) return;

      const label = readLabel(el);
      const href = el.getAttribute("href") ?? "";

      if (window.gtag) {
        window.gtag("event", "cta_click", {
          label,
          href,
          page: pathname,
          element: el.tagName.toLowerCase(),
        });
      }

      // Every tel: link on the site fires the call conversion from here, and
      // only from here, so a tap can neither be missed nor double counted.
      // CallLink declares where it sits via data-call-source; anything else
      // falls back to the page it was clicked on.
      if (href.startsWith("tel:")) {
        trackCallConversion(el.getAttribute("data-call-source") || `site:${pathname}`);
      }
    }

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [pathname]);

  return null;
}

/**
 * Best readable name for an element, preferring what the author declared over
 * whatever text happens to be inside it.
 */
function readLabel(el: HTMLElement): string {
  const explicit = el.getAttribute("data-track") || el.getAttribute("aria-label");
  if (explicit) return explicit.trim().slice(0, 100);
  const text = (el.textContent || "").replace(/\s+/g, " ").trim();
  if (text) return text.slice(0, 100);
  return el.getAttribute("href") || el.tagName.toLowerCase();
}
