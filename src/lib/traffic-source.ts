/**
 * The source label sent with a page view or a join tap: utm_source if the link has one, else "x-ad" when the visit
 * came from a paid X ad. X adds its own click ID (twclid) to ad links; only its presence is
 * used, and the ID itself is never sent or stored.
 */
export function trafficSource(search: string): string {
  const params = new URLSearchParams(search);
  return params.get("utm_source") || (params.get("twclid") ? "x-ad" : "");
}
