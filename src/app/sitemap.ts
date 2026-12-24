export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: `${site.url}/whitepaper`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/privacy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/token`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.5 },
    { url: `${site.url}/referral-terms`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
