import { asset } from "@/lib/asset";
/**
 * Site-wide configuration.
 *
 * External destinations are NOT invented: each one reads from an environment
 * variable and falls back to a safe in-page anchor until the real URL is supplied.
 * See README.md → "Configuration" for the full list.
 */
const env = (key: string, fallback: string) =>
  (process.env[key] ?? "").trim() || fallback;

export const site = {
  name: "Ponte",
  tagline: "Money moves. Confidence stays.",
  description:
    "Trade P2P with verified people. Execute larger trades via OTC. Buy and sell crypto in WhatsApp.",
  url: env("NEXT_PUBLIC_SITE_URL", "https://ponte.example"),
  locale: "en",
  copyrightYear: 2026,
} as const;

/** The owner's referral link: opens Ponte on WhatsApp (launch, 3 Dec 2026). */
const WHATSAPP_LAUNCH = "https://go.getponte.com/r/CR5PEU";
/** Ponte's support email. */
export const SUPPORT_EMAIL = "hello@getponte.com";

export const links = {
  /** Web app entry point (Launch App CTA). */
  app: env("NEXT_PUBLIC_APP_URL", WHATSAPP_LAUNCH),
  /** P2P and OTC are not open yet: these go to the "Coming soon" pages (/p2p, /otc). */
  p2p: env("NEXT_PUBLIC_P2P_URL", asset("/p2p")),
  otc: env("NEXT_PUBLIC_OTC_URL", asset("/otc")),
  /** WhatsApp assistant (wa.me / click-to-chat). */
  whatsapp: env("NEXT_PUBLIC_WHATSAPP_URL", WHATSAPP_LAUNCH),
  /** Championship page: a plain chat link with no referral code, so nobody who joins from it is credited to the owner. */
  whatsappChampionship: "https://wa.me/447424097033?text=Hi",
  /** Support channel (WhatsApp or help desk). */
  /** Opens the WhatsApp help line (the bot hands "support" to the team). */
  support: env("NEXT_PUBLIC_SUPPORT_URL", "https://wa.me/447424097033?text=support"),
  /** Mobile apps are not out yet: these show "Coming soon" (see ComingSoon.tsx). */
  appStore: env("NEXT_PUBLIC_APP_STORE_URL", "#coming-soon-ios"),
  googlePlay: env("NEXT_PUBLIC_GOOGLE_PLAY_URL", "#coming-soon-android"),
  contact: env("NEXT_PUBLIC_CONTACT_URL", `mailto:${SUPPORT_EMAIL}`),
  email: `mailto:${SUPPORT_EMAIL}`,
  helpCentre: env("NEXT_PUBLIC_HELP_CENTRE_URL", "#faq"),
  terms: env("NEXT_PUBLIC_TERMS_URL", "#"),
  privacy: env("NEXT_PUBLIC_PRIVACY_URL", "/privacy"),
  referralTerms: env("NEXT_PUBLIC_REFERRAL_TERMS_URL", "/referral-terms"),
  riskDisclosure: env("NEXT_PUBLIC_RISK_DISCLOSURE_URL", "#"),
  x: env("NEXT_PUBLIC_X_URL", "https://x.com/getponte"),
  /** Official Telegram portal (verified entry to the community group). */
  telegram: env("NEXT_PUBLIC_TELEGRAM_URL", "https://t.me/Pontetoken"),
} as const;

/** True when a link still points at a placeholder anchor rather than a real URL. */
export const isPlaceholder = (href: string) => href.startsWith("#");

/** Attributes for external links; placeholders stay same-tab. */
export const externalProps = (href: string) =>
  isPlaceholder(href) || href.startsWith("/")
    ? {}
    : ({ target: "_blank", rel: "noopener noreferrer" } as const);

/** The running contest: in the full menu, the mobile menu and the footer (the compact bar has no room). */
export const championship = { label: "Championship", href: asset("/championship") } as const;

export const nav = [
  { label: "P2P", href: "#p2p" },
  { label: "OTC", href: "#otc" },
  { label: "WhatsApp", href: "#whatsapp" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
] as const;
