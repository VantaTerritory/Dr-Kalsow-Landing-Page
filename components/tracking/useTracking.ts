"use client";

import { useCallback } from "react";
import {
  trackFormStart,
  trackClickToCall,
  trackLeadComplete,
  hasConsent,
} from "@/lib/tracking";

/** Thin convenience wrapper around the consent-aware tracking helpers. */
export function useTracking() {
  return {
    hasConsent: useCallback(() => hasConsent(), []),
    formStart: useCallback(() => trackFormStart(), []),
    clickToCall: useCallback(() => trackClickToCall(), []),
    leadComplete: useCallback(
      (opts: { eventId: string; hashedEmail?: string; hashedPhone?: string }) =>
        trackLeadComplete(opts),
      [],
    ),
  };
}
