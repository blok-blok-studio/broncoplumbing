"use client";

import { useEffect } from "react";
import { trackLeadConversion, readLeadSource } from "@/lib/tracking";

/**
 * Fires the lead conversion once, on mount.
 *
 * This page is the only place the conversion fires. Reaching it means the API
 * accepted the submission, so a failed or abandoned form can never be counted.
 */
export function ConversionBeacon() {
  useEffect(() => {
    trackLeadConversion(readLeadSource());
  }, []);

  return null;
}
