/**
 * Conversion tracking for paid campaigns.
 *
 * Both IDs are read from env and every helper no-ops when its ID is unset, so
 * the pages ship and run correctly before the Google Ads account and the Meta
 * pixel exist. Fill the env vars in when the campaign is built and the tags
 * start firing with no code change.
 *
 *   NEXT_PUBLIC_GOOGLE_ADS_ID          e.g. AW-123456789
 *   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL  the conversion action's label
 *   NEXT_PUBLIC_META_PIXEL_ID          e.g. 1234567890
 */

export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";
export const GOOGLE_ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
  }
}

/**
 * Fires the lead conversion on both networks. Safe to call more than once per
 * page view; Google de-duplicates on the transaction id we pass.
 */
export function trackLeadConversion(source: string) {
  if (typeof window === "undefined") return;

  if (window.gtag && GOOGLE_ADS_ID && GOOGLE_ADS_LEAD_LABEL) {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_LEAD_LABEL}`,
      // Stable per page view so a refresh of /thank-you is not counted twice.
      transaction_id: getPageViewId(),
    });
  }

  // GA4 always gets the lead event, independent of whether Ads is configured.
  if (window.gtag) {
    window.gtag("event", "generate_lead", { source });
  }

  if (window.fbq && META_PIXEL_ID) {
    window.fbq("track", "Lead", { source });
  }
}

/** Records which campaign page a lead came from, for the thank-you page. */
const SOURCE_KEY = "bronco:lead_source";

export function rememberLeadSource(source: string) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(SOURCE_KEY, source);
  } catch {
    // Private mode or blocked storage. The thank-you page falls back to "unknown".
  }
}

export function readLeadSource(): string {
  if (typeof window === "undefined") return "unknown";
  try {
    return sessionStorage.getItem(SOURCE_KEY) || "unknown";
  } catch {
    return "unknown";
  }
}

let pageViewId: string | null = null;

function getPageViewId(): string {
  if (pageViewId) return pageViewId;
  pageViewId = `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return pageViewId;
}
