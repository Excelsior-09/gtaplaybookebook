/**
 * Client-side Analytics & Meta Pixel helper.
 *
 * - Only loads Meta Pixel / GA4 when actual IDs are configured in SITE_CONFIG
 *   AND the user has granted analytics/advertising consent.
 * - Deduplicates PageView, ViewContent, and InitiateCheckout events.
 * - NEVER fires a Purchase event on button click (checkout happens on Gumroad).
 */

export const CONSENT_STORAGE_KEY = "mm_tracking_consent_v1";

export type ConsentStatus = "granted" | "denied" | null;

export function getStoredConsent(): ConsentStatus {
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "granted" || val === "denied") return val;
    return null;
  } catch {
    return null;
  }
}

export function setStoredConsent(status: "granted" | "denied"): void {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}
