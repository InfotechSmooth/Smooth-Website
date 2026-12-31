"use client";
import { useEffect, useState } from "react";
import { analyticsAllowed } from "@/lib/analytics";
export default function CookieSettings() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => { const timer = setTimeout(() => setEnabled(analyticsAllowed()), 0); return () => clearTimeout(timer); }, []);
  return enabled ? <button type="button" className="hover:text-white" onClick={() => window.dispatchEvent(new Event("smooth-cookie-settings"))}>Cookie settings</button> : null;
}
