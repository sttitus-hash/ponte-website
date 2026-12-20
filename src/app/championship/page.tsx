import type { Metadata } from "next";
import { Section, List } from "@/components/site/LegalPage";
import { links, SUPPORT_EMAIL } from "@/lib/site";

/**
 * Ponte Championship page. Reads the anonymous public feed from the Ponte backend
 * (server-side, refreshed every 60 s). While the contest is switched off the feed
 * returns 404 and the page shows the prizes with "Coming soon".
 * Not linked from the menu or sitemap, and not indexed, until launch.
 */
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Ponte Championship",
  description: "Trade, refer and create on Ponte for 35 days. Top 10 traders, referrers and creators share ₦15,000,000.",
  alternates: { canonical: "/championship" },
  robots: { index: false, follow: false },
};

type Row = { rank: number; player: string; total_ngn?: number; prize_ngn?: number };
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

const naira = (n: number) => "₦" + Math.round(n).toLocaleString("en-NG");
const day = (iso: string, tz: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: tz, day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));

function PrizeTable({ title, prizes }: { title: string; prizes: number[] }) {
  return (
    <div className="rounded-2xl border border-card-stroke bg-card p-6">
      <h3 className="text-[18px] font-medium text-white">{title}</h3>
      <ol className="mt-4 space-y-1 text-[15px]">
        {prizes.slice(0, 5).map((p, i) => (
          <li key={i} className="flex justify-between"><span className="text-grey">{i + 1}{["st", "nd", "rd", "th", "th"][i]}</span><span>{naira(p)}</span></li>
        ))}
        <li className="flex justify-between"><span className="text-grey">6th–10th</span><span>{naira(prizes[5])} each</span></li>
      </ol>
      <p className="mt-4 border-t border-divider pt-3 text-[14px] text-grey">Total {naira(prizes.reduce((a, b) => a + b, 0))}</p>
    </div>
  );
}

function Board({ title, rows, valueLabel, empty }: { title: string; rows: Row[]; valueLabel?: (r: Row) => string; empty: string }) {
  return (
    <div className="rounded-2xl border border-card-stroke bg-card p-6">
      <h3 className="text-[18px] font-medium text-white">{title}</h3>
      {rows.length === 0 ? (
        <p className="mt-4 text-[15px] text-grey">{empty}</p>
      ) : (
        <ol className="mt-4 space-y-1 text-[15px]">
          {rows.map((r) => (
            <li key={r.rank + r.player} className="flex justify-between gap-4">
              <span><span className="inline-block w-7 text-grey">{r.rank}.</span>{r.player}</span>
              {valueLabel ? <span>{valueLabel(r)}</span> : null}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default async function ChampionshipPage() {
  const feed = await load();
  const prizes = feed?.prizes_ngn ?? DEFAULT_PRIZES;
  const total = feed?.total_prize_ngn ?? 15_000_000;
  const tz = feed?.timezone ?? "Africa/Lagos";
  const lastDay = feed ? new Date(new Date(feed.ends_at).getTime() - 1).toISOString() : null;

  return (
    <article className="mx-auto w-full max-w-[1040px] px-5 pb-24 pt-[140px] text-cream lg:pt-[180px]">
      <p className="text-mono-12 text-grey">{feed?.status === "running" ? "Live now" : feed?.status === "ended" ? "Results" : "Coming soon"}</p>
      <h1 className="text-h2 mt-4 text-gradient-light">{feed?.name ?? "Ponte Championship"}</h1>
      <p className="mt-6 max-w-[680px] text-[18px] leading-[1.6] text-cream/90">
        35 days. Three ways to win. The top 10 traders, referrers and content creators share <b className="text-lime">{naira(total)}</b>, paid in naira to their bank accounts.
      </p>
      <p className="mt-3 text-[15px] text-grey">
        {feed ? `${day(feed.starts_at, tz)} to ${day(lastDay!, tz)}` : "Dates will be announced soon."}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <a href={links.whatsapp} className="inline-block rounded-full bg-lime px-7 py-3 text-[15px] font-medium text-black">Join on WhatsApp</a>
        <a href="/championship/rules" className="text-[15px] text-cream underline">Official rules</a>
      </div>

      {feed && feed.status !== "upcoming" ? (
        <section className="mt-16">
          <h2 className="text-[26px] font-medium text-white">{feed.final ? "Final results" : "Leaderboard"}</h2>
          <p className="mt-2 text-[14px] text-grey">
            {feed.final ? "Confirmed after checks and appeals." : "Provisional: updated every minute, confirmed after the contest ends."} Names are hidden; send <b>my ranking</b> on WhatsApp to see your player name.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <Board title="Top traders" rows={feed.boards.traders} empty="No trades yet. Be the first!" valueLabel={(r) => naira(feed.final ? r.prize_ngn ?? 0 : r.total_ngn ?? 0)} />
            <Board title="Top referrers" rows={feed.boards.referrers} empty="No referred trading yet." valueLabel={(r) => naira(feed.final ? r.prize_ngn ?? 0 : r.total_ngn ?? 0)} />
            <Board title="Top creators" rows={feed.boards.creators} empty="Entries are being judged." valueLabel={feed.final ? (r) => naira(r.prize_ngn ?? 0) : undefined} />
          </div>
        </section>
      ) : null}

      <section className="mt-16">
        <h2 className="text-[26px] font-medium text-white">Prizes</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <PrizeTable title="Top traders" prizes={prizes.traders} />
          <PrizeTable title="Top referrers" prizes={prizes.referrers} />
          <PrizeTable title="Top content creators" prizes={prizes.creators} />
        </div>
      </section>

      <div className="mt-16 max-w-[760px] space-y-10 text-[16px] leading-[1.7] text-cream/90">
        <Section title="How to take part">
          <List items={[
            <><b>Traders:</b> every completed buy and sell on Ponte during the 35 days adds to your total. The highest totals win.</>,
            <><b>Referrers:</b> the trading of the people you referred adds to your referrer total. Get your link by sending <b>referral link</b> on WhatsApp.</>,
            <><b>Creators:</b> post about Ponte on TikTok, Instagram, X, YouTube or Facebook, then send <b>submit</b> followed by the link on WhatsApp. Entries are judged on quality, engagement and originality.</>,
            <>On WhatsApp, send <b>championship</b>, <b>leaderboard</b>, <b>my ranking</b>, <b>my referral volume</b>, <b>my entries</b> or <b>my prize</b>.</>,
          ]} />
        </Section>
        <Section title="Who can win">
          <List items={[
            "You must be 18 or over, live in Nigeria and have a verified Ponte account.",
            "Ponte staff and testers cannot win.",
            "Fake, duplicate or self-referred accounts, and trading done only to climb the board, are disqualified.",
          ]} />
        </Section>
        <Section title="Results and payment">
          <List items={[
            "Provisional results are published after the contest ends. You then have 48 hours to appeal by sending appeal followed by your reason on WhatsApp.",
            "After checks and appeals the results are confirmed and prizes are paid in naira to the winner's own bank account.",
            "Contest prizes are separate from referral earnings.",
          ]} />
        </Section>
        <p className="text-[14px] text-grey">
          Run by Ponte Digital LTD. Questions: <a className="text-lime underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Read the <a className="text-lime underline" href="/championship/rules">full rules</a>.
        </p>
      </div>
    </article>
  );
}
