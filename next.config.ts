import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=1 produces a fully static build (used for the GitHub Pages
 * preview); BASE_PATH mounts it under a sub-path. Netlify/production builds
 * leave both unset and use the default Next.js output.
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.BASE_PATH || "";

/**
 * Security headers for every response, pages included. The same headers in netlify.toml only reach static
 * files (fonts, images), because Netlify does not apply them to pages rendered by Next.js.
 *
 * The site loads nothing from other origins: scripts, styles, fonts, images and video are all its own.
 * It talks to one other host, Ponte's own server, for the page-view beacon and the championship feed.
 * 'unsafe-inline' stays for scripts and styles because Next.js writes inline bootstrap scripts and
 * motion writes inline styles; removing it needs per-request nonces, which would stop pages being cached.
 */
const originOf = (url: string | undefined, fallback: string) => {
  try {
    return new URL((url || "").trim() || fallback).origin;
  } catch {
    return new URL(fallback).origin;
  }
};
const ponteApi = originOf(process.env.NEXT_PUBLIC_TRAFFIC_URL, "https://go.getponte.com");

const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self'",
  `connect-src 'self' ${ponteApi}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // The policy is only sent by production builds: the development server needs eval for hot reloading.
  ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }] : []),
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // A static export has no server to send headers, so they are only declared for the normal build.
  ...(isStaticExport ? {} : { headers: async () => [{ source: "/:path*", headers: securityHeaders }] }),
  ...(isStaticExport ? { output: "export" as const, basePath, trailingSlash: true } : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isStaticExport,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
