"use client";

import { useEffect } from "react";
import { trafficSource } from "@/lib/traffic-source";
import { xVisit } from "@/lib/x-visit";

const ENDPOINT = (process.env.NEXT_PUBLIC_TRAFFIC_URL || "https://go.getponte.com/api/t").trim();

/**
 * Counts a page view on Ponte's own server (shown on the admin Traffic page).
 * No cookies and nothing personal: the page path, the referring site and
 * utm_source (or "x-ad" for a paid X click), plus whether this browser has already visited today (a date kept
 * in localStorage).
 */
export function TrafficBeacon() {
  useEffect(() => {
    try {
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
        utm_source: trafficSource(window.location.search),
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

  // Someone from a paid X ad joins as "x-ad"; someone who opened the contest page from a normal X post
  // joins as "x-post". It holds for the visit, whichever button or page they join from.
  useEffect(() => {
    const from = xVisit(window.location.search, document.referrer);
    if (!from || (from === "x-post" && !/\/championship\/?$/.test(window.location.pathname))) return;
    const label = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="https://wa.me/"]');
      if (a) a.href = a.href.replace(/\(via%20(website|contest)\)/, `(via%20${from})`);
    };
    document.addEventListener("click", label, true);
    return () => document.removeEventListener("click", label, true);
  }, []);
  return null;
}
