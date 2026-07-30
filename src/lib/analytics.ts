"use client";

import type { AnalyticsEvent } from "@/types/media";

type AnalyticsWindow = Window & {
  gtag?: (
    command: "event",
    eventName: AnalyticsEvent,
    parameters?: Record<string, string | number | boolean>,
  ) => void;
};

export function trackEvent(
  eventName: AnalyticsEvent,
  parameters?: Record<string, string | number | boolean>,
) {
  if (
    process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER !== "gtag" ||
    typeof window === "undefined"
  ) {
    return;
  }

  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.gtag?.("event", eventName, parameters);
}
