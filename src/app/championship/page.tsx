import type { Metadata } from "next";
import {
  ChampionshipBoards,
  ChampionshipClosing,
  ChampionshipHero,
  ChampionshipQuestions,
  ChampionshipSteps,
  ChampionshipTrust,
  ChampionshipWays,
  type Row,
} from "@/components/championship/Championship";

/**
 * Ponte Championship page. Reads the anonymous public feed from the Ponte backend
 * (server-side, refreshed every 60 s). While the contest is switched off the feed
 * returns 404 and the page shows the prizes with "Coming soon".
 * Linked from the menu, footer and sitemap since the contest was scheduled (26 Dec 2026).
 */
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Ponte Championship",
  description: "Win a share of ₦15,000,000. Trade, refer or create with Ponte on WhatsApp. The top 10 in each win, paid in naira.",
  alternates: { canonical: "/championship" },
};

type Feed = {
  name: string;
  status: "upcoming" | "running" | "ended";
  starts_at: string;
  ends_at: string;
  timezone: string;
  total_prize_ngn: number;
  prizes_ngn: { traders: number[]; referrers: number[]; creators: number[] };
  final: boolean;
  boards: { traders: Row[]; referrers: Row[]; creators: Row[] };
  participants?: number;
  updated_at: string;
};

const FEED = (process.env.CHAMPIONSHIP_FEED_URL || "https://go.getponte.com/api/championship/public").trim();

/** The approved prize tables (₦1,500 per $1), shown before the contest is announced. */
const DEFAULT_PRIZES = {
  traders: [1_800_000, 1_200_000, 900_000, 600_000, 450_000, 210_000, 210_000, 210_000, 210_000, 210_000],
  referrers: [1_500_000, 900_000, 600_000, 450_000, 300_000, 150_000, 150_000, 150_000, 150_000, 150_000],
  creators: [1_500_000, 1_125_000, 750_000, 375_000, 225_000, 105_000, 105_000, 105_000, 105_000, 105_000],
};

async function load(): Promise<Feed | null> {
  try {
    const r = await fetch(FEED, { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) });
    if (!r.ok) return null;
    const j = await r.json();
    return j?.success ? (j as Feed) : null;
  } catch {
    return null;
  }
}

const day = (iso: string, tz: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: tz, day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));

export default async function ChampionshipPage() {
  const feed = await load();
  const prizes = feed?.prizes_ngn ?? DEFAULT_PRIZES;
  const total = feed?.total_prize_ngn ?? 15_000_000;
  const tz = feed?.timezone ?? "Africa/Lagos";
  const lastDay = feed ? new Date(new Date(feed.ends_at).getTime() - 1).toISOString() : null;
  const dates = feed ? `${day(feed.starts_at, tz)} to ${day(lastDay!, tz)}` : null;
  const ends = lastDay ? new Intl.DateTimeFormat("en-GB", { timeZone: tz, day: "numeric", month: "long" }).format(new Date(lastDay)) : null;
  // refreshed with the page every minute
  const daysLeft = feed ? Math.max(1, Math.ceil((new Date(feed.ends_at).getTime() - new Date(feed.updated_at).getTime()) / 86_400_000)) : null;
  const status = feed?.status ?? null;
  const open = status !== "ended";
  const showBoards = !!feed && feed.status !== "upcoming";

  return (
    <article className="text-cream">
      <ChampionshipHero status={status} total={total} ends={ends} daysLeft={daysLeft} />
      <ChampionshipSteps />
      <ChampionshipWays prizes={prizes} open={open} />
      <ChampionshipTrust />
      {showBoards ? <ChampionshipBoards final={feed.final} boards={feed.boards} /> : null}
      <ChampionshipQuestions dates={dates} />
      <ChampionshipClosing total={total} ends={ends} open={open} />
    </article>
  );
}
