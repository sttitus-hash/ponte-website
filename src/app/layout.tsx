import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProvider } from "@/lib/scroll/ScrollProvider";
import { PerfProbe } from "@/components/dev/PerfProbe";
import { ComingSoon } from "@/components/site/ComingSoon";
import { TrafficBeacon } from "@/components/site/TrafficBeacon";
import { site } from "@/lib/site";
import "@fontsource/space-grotesk/300.css";
import "@fontsource/space-grotesk/400.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["P2P crypto", "OTC trading", "WhatsApp crypto", "escrow", "verified counterparties"],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: "/",
    locale: "en_GB",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.tagline }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/apple-icon.png",
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/** At Aero is only linked when its licensed files were installed at build time. */
const hasAtAero = existsSync(join(process.cwd(), "public", "fonts", "AtAero-Retina.woff2"));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning (one level, attributes only): browser extensions write attributes onto
    // <html> and <body> before React hydrates, which React otherwise reports as a mismatch
    <html lang="en" className={`${GeistMono.variable} ${GeistSans.variable} h-full`} suppressHydrationWarning>
      {hasAtAero ? (
        <head>
          {/* eslint-disable-next-line @next/next/no-css-tags -- licensed font CSS lives outside the bundle on purpose */}
          <link rel="stylesheet" href="/fonts/at-aero.css" />
        </head>
      ) : null}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-lime px-5 py-3 text-mono-16 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ScrollProvider>
          <Header />
          {/* `main` sits above the sticky footer so the final CTA scrolls up and reveals it */}
          <main id="main" className="relative z-10 flex-1 bg-black">
            {children}
          </main>
          <Footer />
          <ComingSoon />
          <TrafficBeacon />
          <PerfProbe />
        </ScrollProvider>
      </body>
    </html>
  );
}
