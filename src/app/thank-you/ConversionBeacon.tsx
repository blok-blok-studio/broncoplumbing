"use client";

import { useEffect, useRef } from "react";
import { trackLeadConversion, readLeadSource } from "@/lib/tracking";

/**
 * Fires the lead conversion once, on mount.
 *
 * This page is the only place the conversion fires. Reaching it means the API
 * accepted the submission, so a failed or abandoned form can never be counted.
 */
export function ConversionBeacon() {
  const fired = useRef(false);

  useEffect(() => {
    // StrictMode invokes effects twice in development, and a remount would
    // otherwise report the same lead again. The Ads conversion is deduped by
    // transaction_id regardless, but the GA4 event is not.
    if (fired.current) return;
    fired.current = true;
    trackLeadConversion(readLeadSource());
  }, []);

  return null;
}
