export const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
export const consentKey = "smooth-analytics-consent-v1";
type AnalyticsWindow = Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
export function analyticsAllowed() {
  return typeof window !== "undefined" && process.env.NODE_ENV === "production" &&
    process.env.NEXT_PUBLIC_VERCEL_ENV !== "preview" &&
    ["smoothinfotech.com", "www.smoothinfotech.com"].includes(window.location.hostname) &&
    /^G-[A-Z0-9]+$/.test(measurementId);
}
export function trackEvent(name: "whatsapp_click" | "phone_click" | "email_click" | "generate_lead") {
  try {
    if (analyticsAllowed() && localStorage.getItem(consentKey) === "accepted") {
      (window as AnalyticsWindow).gtag?.("event", name);
    }
  } catch { /* Analytics must never interrupt website functionality. */ }
}
