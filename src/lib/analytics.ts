"use client";

import { IS_PREVIEW } from "@/lib/preview";

// Brief section 8: "Analytics events on the new surfaces only, gated on
// the preview flag: cta_audit_click, micro_packages_click, market_toggle,
// dashboard_demo_tab, founder_focus_apply_start, founder_focus_apply_submit,
// founder_focus_paid_click. Do not change existing events."
//
// These are a new, small event taxonomy for the new surfaces only -- not
// the existing Meta Pixel / GA page-view tracking, which is untouched.
// "Gated on the preview flag" is read the same way section 0 reads it for
// every other tracker on this branch: preview visitors are not real
// traffic, so no event fires for real while IS_PREVIEW is true. Reuses
// window.gtag if GoogleAnalytics.tsx has already loaded it; otherwise a
// no-op, since this branch adds no new analytics backend.
export type SignalNoirEvent =
  | "cta_audit_click"
  | "micro_packages_click"
  | "market_toggle"
  | "dashboard_demo_tab"
  | "founder_focus_apply_start"
  | "founder_focus_apply_submit"
  | "founder_focus_paid_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: SignalNoirEvent, params: Record<string, string> = {}) {
  if (IS_PREVIEW) {
    // Preview traffic is never real traffic. Still useful to see in the
    // preview's own console while reviewing, so it isn't silently dropped.
    if (typeof window !== "undefined") {
      console.info(`[preview] ${name}`, params);
    }
    return;
  }
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}
