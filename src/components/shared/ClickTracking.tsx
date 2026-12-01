"use client";

import { useEffect } from "react";
import { captureClickIds, trackCallConversion } from "@/lib/tracking";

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
  useEffect(() => {
    // Remember the Google Ads click id from the landing URL so a later quote
    // request can be tied back to the ad once the job is booked.
    captureClickIds();
  }, []);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const el = target?.closest?.("a, button") as HTMLElement | null;
      if (!el) return;

      const label = readLabel(el);
      const href = el.getAttribute("href") ?? "";
      // Read the path at click time rather than through usePathname. That hook
      // in a root-layout client component forces a Suspense boundary during SSR
      // which the client tree does not match, and the resulting hydration
      // mismatch makes React discard and re-render the page. Reading location
      // here is also simply more accurate: it is always the current path.
      const page = window.location.pathname;

      if (window.gtag) {
        window.gtag("event", "cta_click", {
          label,
          href,
          page,
          element: el.tagName.toLowerCase(),
        });
      }

      // Every tel: link on the site fires the call conversion from here, and
      // only from here, so a tap can neither be missed nor double counted.
      // CallLink declares where it sits via data-call-source; anything else
      // falls back to the page it was clicked on.
      if (href.startsWith("tel:")) {
        trackCallConversion(el.getAttribute("data-call-source") || `site:${page}`);
      }
    }

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
    // No dependencies: the listener lives on document and reads the current
    // path per click, so it never needs re-attaching on navigation.
  }, []);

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
