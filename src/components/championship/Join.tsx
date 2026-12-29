"use client";

import { useEffect, useState, type ReactNode } from "react";
import { asset } from "@/lib/asset";
import { links } from "@/lib/site";
import { trafficSource } from "@/lib/traffic-source";

const ENDPOINT = (process.env.NEXT_PUBLIC_TRAFFIC_URL || "https://go.getponte.com/api/t").trim();

/** Counts a tap on a join button as a view of /championship/join-<place>, so taps can be compared with visits. Nothing personal. */
function countTap(place: string) {
  try {
    const body = JSON.stringify({
      path: `/championship/join-${place}`,
      referrer: document.referrer || "",
      utm_source: trafficSource(window.location.search),
      new_visitor: false,
    });
    navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: "text/plain" }));
  } catch {
    /* never block the link */
  }
}

function Chat({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" className={className}>
      <path d="M4 4.5h16v11.5H11l-4.6 4V16H4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 8.7h8M8 12h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * The join button. It opens in the same tab on purpose: the X, Instagram and TikTok in-app browsers
 * can ignore links that ask for a new tab.
 */
export function Join({
  place,
  tone = "ink",
  size = "lg",
  children = "Join on WhatsApp",
  className = "",
}: {
  place: string;
  tone?: "ink" | "lime";
  size?: "lg" | "md";
  children?: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={links.whatsappChampionship}
      onClick={() => countTap(place)}
      className={`inline-flex items-center justify-center gap-3 rounded-full font-[family-name:var(--font-display)] font-medium tracking-[-0.01em] transition-transform active:scale-[.98] ${
        size === "lg" ? "h-[64px] px-8 text-[22px]" : "h-[52px] px-6 text-[18px]"
      } ${tone === "ink" ? "bg-ink text-lime hover:bg-black" : "bg-lime text-ink hover:bg-lime-pale"} ${className}`}
    >
      <Chat className={size === "lg" ? "size-7" : "size-6"} />
      {children}
    </a>
  );
}

/** Phones only: keeps the join button in reach once the first one has scrolled away. */
export function StickyJoin({ note }: { note: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const first = document.getElementById("join-first");
    const last = document.getElementById("join-last");
    if (!first || !last) return;
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting));
      setOn(![...seen.values()].some(Boolean) && window.scrollY > 200);
    });
    io.observe(first);
    io.observe(last);
    return () => io.disconnect();
  }, []);
  return (
      <div
        inert={!on}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 transition-transform duration-300 lg:hidden ${on ? "translate-y-0" : "translate-y-full"}`}
      >
        <Join place="sticky" tone="lime" size="md" className="w-full" />
        <p className="mt-2 text-center text-[13px] leading-[1.3] text-cream/75">{note}</p>
      </div>
  );
}

/** The explainer film. Nothing is downloaded until it is tapped, to save people's data. */
export function Film() {
  const [play, setPlay] = useState(false);
  const cls = "aspect-[9/16] w-full rounded-[10px] bg-lime object-cover";
  if (play)
    return (
      <video className={cls} src={asset("/videos/championship.mp4")} poster={asset("/images/championship/video.webp")} controls autoPlay playsInline aria-label="How the Ponte Championship works" />
    );
  return (
    <button type="button" onClick={() => setPlay(true)} aria-label="Play the film: how the Ponte Championship works, 2 minutes 19 seconds" className="group relative block w-full cursor-pointer">
      {/* eslint-disable-next-line @next/next/no-img-element -- one small poster, already sized */}
      <img src={asset("/images/championship/video.webp")} alt="" width={720} height={1280} loading="lazy" className={cls} />
      <span className="absolute left-1/2 top-1/2 flex size-[92px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-lime transition-transform group-hover:scale-105">
        <svg width="34" height="38" viewBox="0 0 34 38" aria-hidden="true">
          <path d="M4 3.5 30 19 4 34.5Z" fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="absolute bottom-4 left-4 rounded-[4px] bg-ink px-3 py-2 font-[family-name:var(--font-mono)] text-[15px] text-cream">2:19, with sound</span>
    </button>
  );
}
