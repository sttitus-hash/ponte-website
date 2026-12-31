/**
 * How someone reached us from X: "x-ad" for a paid ad, "x-post" for a normal post, reply or profile link,
 * or null. X adds its own click ID (twclid) to ad links; a post opened from X arrives from t.co.
 * Nothing about the person is read or stored.
 */
export function xVisit(search: string, referrer: string): "x-ad" | "x-post" | null {
  const params = new URLSearchParams(search);
  const utm = (params.get("utm_source") || "").toLowerCase();
  if (params.has("twclid") || utm === "x-ad") return "x-ad";
  if (utm) return utm === "x" || utm === "twitter" ? "x-post" : null;
  if (/^android-app:\/\/com\.twitter\.android/i.test(referrer)) return "x-post";
  try {
    return /^(.+\.)?(t\.co|x\.com|twitter\.com)$/.test(new URL(referrer).hostname) ? "x-post" : null;
  } catch {
    return null;
  }
}
