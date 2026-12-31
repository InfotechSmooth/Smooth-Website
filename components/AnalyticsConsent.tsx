"use client";

import { useEffect, useState } from "react";
import { analyticsAllowed, consentKey, measurementId, trackEvent } from "@/lib/analytics";

type GAWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
let started = false;
function startAnalytics() {
  if (started || !analyticsAllowed()) return;
  started = true;
  const w = window as GAWindow;
  w.dataLayer = w.dataLayer || [];
  // Keep Google's conventional gtag dataLayer arguments object.
  // eslint-disable-next-line prefer-rest-params
  w.gtag = function () { w.dataLayer!.push(arguments); };
  w.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  w.gtag("js", new Date());
  w.gtag("config", measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export default function AnalyticsConsent() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!analyticsAllowed()) return;
    const timer = window.setTimeout(() => {
      try {
        const choice = localStorage.getItem(consentKey);
        if (choice === "accepted") startAnalytics();
        else if (choice !== "rejected") setVisible(true);
      } catch { /* No storage: leave analytics disabled. */ }
    }, 0);
    const open = () => setVisible(true);
    const click = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const href = link?.getAttribute("href") || "";
      if (/^https:\/\/(api\.whatsapp\.com|wa\.me)\//i.test(href)) trackEvent("whatsapp_click");
      else if (href.startsWith("tel:")) trackEvent("phone_click");
      else if (href.startsWith("mailto:")) trackEvent("email_click");
    };
    const sync = (event: StorageEvent) => { if (event.key === consentKey || event.key === null) window.location.reload(); };
    window.addEventListener("smooth-cookie-settings", open);
    window.addEventListener("storage", sync);
    document.addEventListener("click", click, true);
    return () => { clearTimeout(timer); window.removeEventListener("smooth-cookie-settings", open); window.removeEventListener("storage", sync); document.removeEventListener("click", click, true); };
  }, []);
  function choose(accept: boolean) {
    try {
      localStorage.setItem(consentKey, accept ? "accepted" : "rejected");
      if (accept) startAnalytics();
      else {
        const w = window as GAWindow;
        if (started) Object.assign(w, { [`ga-disable-${measurementId}`]: true });
        for (const cookie of document.cookie.split(";")) {
          const name = cookie.split("=")[0].trim();
          if (/^_ga(?:_|$)/.test(name)) {
            for (const domain of ["", "; Domain=smoothinfotech.com", `; Domain=${location.hostname}`]) document.cookie = `${name}=; Max-Age=0; Path=/${domain}; Secure; SameSite=Lax`;
          }
        }
        if (started) window.location.reload();
      }
    } catch { /* Fail closed. */ }
    setVisible(false);
  }
  if (!visible) return null;
  return <section aria-label="Analytics cookie preferences" className="fixed bottom-24 left-4 right-4 z-[100] max-w-md rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-xl sm:right-auto">
    <h2 className="text-base font-bold">Website analytics</h2>
    <p className="mt-2 text-sm text-slate-600">With your permission, we use Google Analytics to understand website visits and improve our services. You can reject analytics or change your choice anytime. <a className="underline" href="/privacy">Privacy policy</a>.</p>
    <div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={() => choose(false)} className="rounded-lg border border-slate-400 px-4 py-2 text-sm font-semibold">Reject analytics</button><button type="button" onClick={() => choose(true)} className="rounded-lg border border-blue-700 bg-blue-700 px-4 py-2 text-sm font-semibold text-white">Accept analytics</button></div>
  </section>;
}
