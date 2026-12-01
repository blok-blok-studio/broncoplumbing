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
/**
 * Google call reporting. Different mechanism from the label above: Google
 * swaps the number shown to ad visitors for a forwarding number and counts a
 * conversion on a real connected call of sufficient length, rather than on a
 * tap. Set this OR the tap label, never both, or one call is counted twice.
 */
export const GOOGLE_ADS_CALL_CONVERSION_ID =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_CONVERSION_ID ?? "";

type Gtag = (...args: unknown[]) => void;

/**
 * Enhanced conversions. Google matches a conversion to the ad click using
 * first-party data the customer already gave us on the form, which recovers
 * conversions that cookie-based matching alone misses.
 *
 * gtag does the SHA256 hashing itself, so raw values are passed here and never
 * leave the browser unhashed. Google requires normalization first: trimmed,
 * lowercased email, and phone in E.164.
 *
 * Sends both email and phone, which gives Google two chances to match and a
 * better match rate than email alone.
 *
 * The privacy policy and SMS terms disclose this directly. The carrier-facing
 * A2P 10DLC promise is specifically that numbers are never sold, rented, or
 * shared for marketing, and that stays true: this is one-way hashed and used
 * only to attribute an enquiry to an ad click. Keep those two statements in
 * step with this code if it ever changes.
 *
 * Requires "Enhanced conversions" to be turned on for the conversion action in
 * the Google Ads account. Without that it is simply ignored.
 */
export type LeadIdentity = { email: string; phone: string };

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** US numbers to E.164. Returns "" when the input is not a usable US number. */
function normalizePhoneE164(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return "";
}

/**
 * Stages the customer's details on the gtag instance. gtag keeps this in memory
 * for the session, so the conversion that fires after a client-side route
 * change to /thank-you still picks it up, and we never put personal data into
 * storage ourselves.
 */
export function setLeadIdentity({ email, phone }: LeadIdentity) {
  if (typeof window === "undefined" || !window.gtag) return;
  const userData: Record<string, string> = {};
  const e = normalizeEmail(email);
  const p = normalizePhoneE164(phone);
  if (e) userData.email = e;
  if (p) userData.phone_number = p;
  if (!Object.keys(userData).length) return;
  window.gtag("set", "user_data", userData);
}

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

/**
 * Records which campaign page a lead came from, and doubles as proof that a
 * submission actually happened. /thank-you is a plain URL, so without this a
 * bookmark, a shared link, or a crawler hitting it would report a lead that
 * never existed and teach Smart Bidding on fiction.
 */
const SOURCE_KEY = "bronco:lead_source";

export function rememberLeadSource(source: string) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(SOURCE_KEY, source);
  } catch {
    // Private mode or blocked storage. consumeLeadSource returns null and the
    // conversion is skipped, which is the safe direction to fail in.
  }
}

/**
 * Returns the source once and clears it, so a refresh or a back-then-forward
 * through /thank-you cannot report the same lead twice. Null means this visit
 * did not follow a submission.
 */
export function consumeLeadSource(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const v = sessionStorage.getItem(SOURCE_KEY);
    if (!v) return null;
    sessionStorage.removeItem(SOURCE_KEY);
    return v;
  } catch {
    return null;
  }
}

let pageViewId: string | null = null;

function getPageViewId(): string {
  if (pageViewId) return pageViewId;
  pageViewId = `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return pageViewId;
}

/**
 * Google Ads click ids (gclid on web, gbraid/wbraid on iOS) from the ad the
 * visitor came in on. Kept for 90 days, the window Google accepts offline
 * conversions in, and sent with the quote form so Bronco Ops can report the
 * job back to the Search campaign once it is booked.
 */
const CLICK_KEY = "bronco:click_ids";
const CLICK_TTL_MS = 90 * 24 * 60 * 60 * 1000;

export type ClickIds = { gclid?: string; gbraid?: string; wbraid?: string };

const cleanId = (v: string | null) => (v || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 200);

export function captureClickIds() {
  if (typeof window === "undefined") return;
  try {
    const q = new URLSearchParams(window.location.search);
    const ids: ClickIds = {};
    for (const k of ["gclid", "gbraid", "wbraid"] as const) {
      const v = cleanId(q.get(k));
      if (v.length >= 10) ids[k] = v;
    }
    if (!Object.keys(ids).length) return;
    // The newest ad click wins: it is the one that brought them back.
    localStorage.setItem(CLICK_KEY, JSON.stringify({ ...ids, ts: Date.now() }));
  } catch {
    // Storage blocked: the booking just won't carry a click id.
  }
}

export function getClickIds(): ClickIds {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(CLICK_KEY);
    if (!raw) return {};
    const { ts, ...ids } = JSON.parse(raw) as ClickIds & { ts?: number };
    if (!ts || Date.now() - ts > CLICK_TTL_MS) {
      localStorage.removeItem(CLICK_KEY);
      return {};
    }
    return ids;
  } catch {
    return {};
  }
}
