"use client";

import { useEffect, useState } from "react";

/**
 * The iOS and Android apps aren't out yet. Any link to "#coming-soon-ios" or
 * "#coming-soon-android" (the App Store / Google Play buttons) shows a short
 * "Coming soon" notice instead of navigating.
 */
export function ComingSoon() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest?.('a[href^="#coming-soon"]') as HTMLAnchorElement | null;
      if (!link) return;
      event.preventDefault();
      const which = link.getAttribute("href") === "#coming-soon-ios" ? "iOS" : "Android";
      setMessage(`The Ponte ${which} app is coming soon. Use Ponte on WhatsApp today.`);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setMessage(null), 3500);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-[100] w-[calc(100%-32px)] max-w-[420px] -translate-x-1/2 rounded-full border border-white/10 bg-ink px-5 py-3 text-center text-mono-14 normal-case text-lime shadow-lg"
    >
      {message}
    </div>
  );
}
