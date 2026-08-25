/**
 * Google Ads conversion tracking for the paid campaign pages.
 *
 * Every ID is read from env and each helper no-ops when its ID is unset, so
 * the pages ship and run correctly before the Google Ads account exists. Fill
 * the env vars in when the campaign is built and the tags start firing with no
 * code change.
 *
 *   NEXT_PUBLIC_GOOGLE_ADS_ID          e.g. AW-123456789
 *   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL  conversion label for a form submission
 *   NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL  conversion label for a phone-number tap
 */

export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";
export const GOOGLE_ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "";
export const GOOGLE_ADS_CALL_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL ?? "";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

function sendConversion(label: string, transactionId: string) {
  if (!window.gtag || !GOOGLE_ADS_ID || !label) return;
  window.gtag("event", "conversion", {
    send_to: `${GOOGLE_ADS_ID}/${label}`,
    transaction_id: transactionId,
  });
}

/**
 * Form-submission conversion. Fired from /thank-you, which is only reachable
 * after the API accepts a submission.
 */
export function trackLeadConversion(source: string) {
  if (typeof window === "undefined") return;

  // Stable per page view so a refresh of /thank-you is not counted twice.
  sendConversion(GOOGLE_ADS_LEAD_LABEL, getPageViewId());

  if (window.gtag) {
    window.gtag("event", "generate_lead", { source });
  }
}

/**
 * Phone-tap conversion.
 *
 * Most plumbing leads call rather than fill in a form, so without this the
 * campaign reports a fraction of the conversions it actually produced and the
 * bidding optimises against bad data. Counted as an intent signal: it fires on
 * the tap, which is the last thing the page can observe. Whether the call
 * connected is a Google Ads call-reporting question, not a website one.
 */
export function trackCallConversion(source: string) {
  if (typeof window === "undefined") return;

  // Per-tap id: two taps are two intents and both should count.
  sendConversion(GOOGLE_ADS_CALL_LABEL, `call-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);

  if (window.gtag) {
    window.gtag("event", "phone_tap", { source });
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
