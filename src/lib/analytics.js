import { base44 } from "@/api/base44Client";

/**
 * Lightweight analytics wrapper. Sends events to Google Analytics 4 (gtag)
 * when the snippet in index.html is configured, and mirrors key events into
 * Base44's built-in analytics so project views are tracked even before GA
 * is wired up. Replace G-XXXXXXXXXX in index.html with your GA4 Measurement ID.
 */

export function trackPageView(path) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "page_view", { page_path: path || window.location.pathname });
  }
}

export function trackProjectView(title, id) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "project_view", { project_title: title, project_id: String(id) });
  }
  try {
    base44.analytics.track({ eventName: "project_view", properties: { project_title: title, project_id: String(id) } });
  } catch {}
}