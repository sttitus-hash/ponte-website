"use client";

import { useEffect } from "react";

const ENDPOINT = (process.env.NEXT_PUBLIC_TRAFFIC_URL || "https://go.getponte.com/api/t").trim();

/**
 * Counts a page view on Ponte's own server (shown on the admin Traffic page).
 * No cookies and nothing personal: the page path, the referring site and
 * utm_source, plus whether this browser has already visited today (a date kept
 * in localStorage).
 */
export function TrafficBeacon() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const today = new Date().toISOString().slice(0, 10);
      let newVisitor = false;
      try {
        newVisitor = window.localStorage.getItem("ponte_seen") !== today;
        window.localStorage.setItem("ponte_seen", today);
      } catch {
        newVisitor = false;
      }
      const body = JSON.stringify({
        path: window.location.pathname,
        referrer: document.referrer || "",
        utm_source: params.get("utm_source") || "",
        new_visitor: newVisitor,
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "text/plain" }));
      } else {
        fetch(ENDPOINT, { method: "POST", body, keepalive: true, mode: "no-cors" }).catch(() => undefined);
      }
    } catch {
      /* never break the page for analytics */
    }
  }, []);
  return null;
}
