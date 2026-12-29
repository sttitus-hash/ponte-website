import Image from "next/image";
import type { ReactNode } from "react";
import { asset } from "@/lib/asset";
import { SUPPORT_EMAIL } from "@/lib/site";
import { Film, Join, StickyJoin } from "./Join";

/**
 * Ponte Championship landing page. Most visitors arrive from an ad, on a phone, not knowing Ponte.
 * So: the prize and one button come first, everything is plain HTML (nothing waits for scripts to
 * become visible), and the details sit further down. Every figure comes from the page (the approved
 * prize tables or the live feed).
 */

export type Row = { rank: number; player: string; total_ngn?: number; prize_ngn?: number };
export type Status = "upcoming" | "running" | "ended" | null;
type Prizes = { traders: number[]; referrers: number[]; creators: number[] };

export const naira = (n: number) => "₦" + Math.round(n).toLocaleString("en-NG");

const shell = "mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10";
const display = "font-[family-name:var(--font-display)]";
const mono = "font-[family-name:var(--font-mono)]";
const h2 = `${display} text-[clamp(2.5rem,1.6rem+4vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.03em]`;

/* -------------------------------------------------------------------------- */

export function ChampionshipHero({ status, total, ends, daysLeft }: { status: Status; total: number; ends: string | null; daysLeft: number | null }) {
  const open = status !== "ended";
  const left = daysLeft === null ? null : daysLeft <= 1 ? "Last day" : `${daysLeft} days left`;
  return (
    <section aria-labelledby="championship-title" className="bg-black px-2 pt-[68px] lg:px-4 lg:pt-[96px]">
      <div className="on-lime relative overflow-hidden rounded-[14px] bg-[#edf08f] text-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-6 lg:px-10">
          <div className="px-4 pt-5 sm:px-8 lg:px-0 lg:py-20">
            <p className="flex flex-wrap gap-2 text-[16px] font-medium leading-none">
              <span className="flex items-center gap-2 rounded-[4px] bg-ink px-3 py-2 text-lime">
                {status === "running" ? <span aria-hidden="true" className="size-2 rounded-full bg-lime" /> : null}
                {status === "running" ? "Live now" : status === "ended" ? "Finished" : "Coming soon"}
              </span>
              {status === "running" && left ? <span className="rounded-[4px] bg-ink/10 px-3 py-2">{left}</span> : null}
            </p>
            <p className="mt-4 text-[17px] font-medium leading-none text-olive lg:text-[20px]">Ponte Championship</p>
            <h1 id="championship-title" className={`${display} mt-2 font-medium tracking-[-0.04em]`}>
              <span className="block text-[clamp(1.7rem,8.2vw,3.4rem)] leading-[1.02] lg:text-[3.6rem]">Win a share of</span>
              <span className="block whitespace-nowrap text-[clamp(2.4rem,13.6vw,6.4rem)] leading-[0.98] lg:text-[clamp(4rem,6vw,5.6rem)]">{naira(total)}</span>
            </h1>
            <p className="mt-3 max-w-[500px] text-[19px] leading-[1.36] lg:mt-6 lg:text-[23px]">
              Trade, refer or create with Ponte on WhatsApp. The top 10 in each win, paid in naira.
            </p>
            {open ? (
              <div id="join-first" className="mt-5 lg:mt-8">
                <Join place="hero" className="w-full sm:w-auto" />
                <p className="mt-3 text-[16px] leading-[1.4] text-olive">
                  Tap, send “Hi”, and we’ll reply in the chat.{ends ? <span className="whitespace-nowrap"> Ends {ends}.</span> : null}
                </p>
              </div>
            ) : (
              <span id="join-first" />
            )}
          </div>
          <Image
            src={asset("/images/championship/podium.webp")}
            alt="First prizes: Refer 1.5 million naira, Trade 1.8 million naira, Create 1.5 million naira."
            width={1200}
            height={956}
            priority
            unoptimized
            className="mt-3 w-full [mask-image:linear-gradient(#0000_1%,#000_9%,#000_90%,#0000)] lg:mt-0 lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(#0000_1%,#000_9%,#000_90%,#0000),linear-gradient(90deg,#0000,#000_6%,#000_94%,#0000)]"
          />
        </div>
      </div>
      <p className="mx-auto max-w-[1280px] px-3 py-4 text-[15px] leading-[1.45] text-cream/80 lg:px-10">
        For people aged 18 or over living in Nigeria, with a verified Ponte account.{" "}
        <a href={asset("/championship/rules")} className="underline underline-offset-4 hover:text-lime">
          Official rules
        </a>
      </p>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

export function ChampionshipSteps() {
  const steps: [string, string][] = [
    ["Say hi on WhatsApp", "Tap the button and send “Hi”. Everything happens in that one chat."],
    ["Set up your account", "Answer a few questions and verify your identity. Creators can verify later, before they are paid."],
    ["Pick your way to win", "Trade, refer friends or post about Ponte. You can do all three."],
  ];
  return (
    <section aria-labelledby="how" className="bg-black pt-10 lg:pt-24">
      <div className={`${shell} grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center lg:gap-20`}>
        <div>
          <h2 id="how" className={`${h2} text-white`}>
            New to Ponte?
          </h2>
          <p className="mt-4 max-w-[560px] text-[19px] leading-[1.45] text-cream/90 lg:text-[21px]">
            Ponte lets you buy and sell crypto with naira, right inside WhatsApp. Here’s how to join in.
          </p>
          <ol className="mt-8 lg:mt-10">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-5 border-t border-white/15 py-5 lg:py-6">
                <span aria-hidden="true" className={`${mono} flex size-11 shrink-0 items-center justify-center rounded-[4px] bg-lime text-[20px] text-ink`}>
                  {i + 1}
                </span>
                <div>
                  <h3 className={`${display} text-[25px] font-medium leading-[1.12] tracking-[-0.015em] text-white lg:text-[29px]`}>{t}</h3>
                  <p className="mt-1.5 text-[17px] leading-[1.45] text-cream/80">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto w-full max-w-[340px]">
          <Film />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

const KINDS = [
  {
    key: "traders",
    place: "trade",
    title: "Trade",
    bg: "bg-[#edf08f]",
    line: "Every completed buy and sell adds to your score. There’s no minimum.",
    eg: ["Buy ₦50,000", "Sell ₦30,000", "Score ₦80,000"],
    how: "Join, then trade for your own genuine needs. Failed, cancelled, unpaid or refunded orders don’t count.",
    cta: "Join to trade",
  },
  {
    key: "referrers",
    place: "refer",
    title: "Refer",
    bg: "bg-[#d5f8ea]",
    line: "Your friends’ trades add to your score. You don’t need to trade yourself.",
    eg: ["3 friends trade", "₦100,000 each", "Score ₦300,000"],
    how: "Send “referral link” on WhatsApp and share your link. Sign-ups alone don’t count: your friends must trade, and yours must be the first link they register with.",
    cta: "Join to refer",
  },
  {
    key: "creators",
    place: "create",
    title: "Create",
    bg: "bg-[#f7f4ec]",
    line: "Post about using Ponte on TikTok, Instagram, X, YouTube or Facebook.",
    eg: ["Tag @getponte", "#PonteChampionship", "Add a Ponte link"],
    how: "Follow @getponte on X, then send “submit” and your post’s link on WhatsApp. Up to 10 entries, judged on quality, engagement and originality.",
    cta: "Join to create",
  },
] as const;

export function ChampionshipWays({ prizes, open }: { prizes: Prizes; open: boolean }) {
  return (
    <section aria-labelledby="ways" className="bg-black pt-16 lg:pt-28">
      <div className={shell}>
        <h2 id="ways" className={`${h2} text-white`}>
          Three ways to win
        </h2>
        <p className="mt-4 text-[19px] leading-[1.45] text-cream/90 lg:text-[21px]">30 prizes over 35 days, ten in each. You can win in more than one.</p>
        <div className="mt-8 grid gap-3 lg:mt-12 lg:grid-cols-3">
          {KINDS.map((k) => {
            const p = prizes[k.key];
            return (
              <article key={k.key} className={`on-lime relative flex flex-col overflow-hidden rounded-[14px] ${k.bg} p-5 text-ink lg:p-7`}>
                <Image
                  src={asset(`/images/championship/${k.place}.webp`)}
                  alt=""
                  width={560}
                  height={504}
                  unoptimized
                  loading="eager"
                  className="pointer-events-none absolute -right-4 -top-3 w-[196px] [mask-image:radial-gradient(closest-side,#000_78%,#0000)] lg:w-[210px]"
                />
                <h3 className={`${display} relative text-[56px] font-medium leading-none tracking-[-0.035em] lg:text-[60px]`}>{k.title}</h3>
                <p className="mt-9 text-[17px] text-ink/80">1st prize</p>
                <p className={`${display} relative mt-0.5 whitespace-nowrap text-[48px] font-medium leading-none tracking-[-0.04em]`}>{naira(p[0])}</p>
                <p className="mt-5 text-[19px] leading-[1.38] lg:min-h-[4.2em]">{k.line}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {k.eg.map((x, i) => (
                    <li key={x} className={`rounded-[4px] px-2.5 py-1.5 text-[16px] font-medium leading-[1.25] ${i === 2 && k.place !== "create" ? "bg-ink text-lime" : "bg-ink/10"}`}>
                      {x}
                    </li>
                  ))}
                </ul>
                <details className="group mt-5 border-t border-ink/20 pt-1">
                  <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                    How it works and all 10 prizes
                    <span aria-hidden="true" className="text-[26px] leading-none transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-4 text-[16px] leading-[1.45]">{k.how}</p>
                  <dl className="pb-2">
                    {[...p.slice(0, 5).map((v, i) => [["1st", "2nd", "3rd", "4th", "5th"][i], naira(v)]), ["6th to 10th", `${naira(p[5])} each`], ["Total", naira(p.reduce((a, b) => a + b, 0))]].map(([a, b]) => (
                      <div key={a} className="flex justify-between border-t border-ink/15 py-2.5 text-[17px]">
                        <dt>{a}</dt>
                        <dd className="font-medium">{b}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
                {open ? (
                  <div className="mt-auto pt-4">
                    <Join place={k.place} size="md" className="w-full">
                      {k.cta}
                    </Join>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

export function ChampionshipTrust() {
  const items: [string, string][] = [
    ["Paid in naira", "Prizes go to your own bank account after the results are checked."],
    ["We never ask for your PIN", "Or your password, or a payment to release a prize. If someone does, it isn’t Ponte."],
    ["Fair for everyone", "Fake accounts, self-referrals and trading back and forth to climb the board can be disqualified."],
  ];
  return (
    <section aria-labelledby="trust" className="bg-black pt-16 lg:pt-28">
      <div className={shell}>
        <div className="rounded-[14px] bg-forest p-5 text-mint sm:p-8 lg:p-12">
          <h2 id="trust" className={`${h2} text-white`}>
            Real prizes,
            <br />
            clear rules
          </h2>
          <ul className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-3 lg:gap-10">
            {items.map(([t, d]) => (
              <li key={t} className="border-t border-mint/30 pt-4">
                <h3 className={`${display} text-[25px] font-medium leading-[1.12] tracking-[-0.015em] text-lime`}>{t}</h3>
                <p className="mt-2 text-[17px] leading-[1.45]">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function Board({ title, rows, value, creators, final }: { title: string; rows: Row[]; value?: (r: Row) => string; creators?: boolean; final: boolean }) {
  const free = Math.max(0, 10 - rows.length);
  return (
    <div className="rounded-[14px] border border-white/15 bg-card p-5 lg:p-7">
      <h3 className={`${display} text-[25px] font-medium tracking-[-0.015em] text-white`}>{title}</h3>
      {rows.length ? (
        <ol className="mt-3">
          {rows.map((r) => (
            <li key={r.rank + r.player} className="flex items-center justify-between gap-3 border-t border-white/10 py-3 text-[17px]">
              <span className="flex min-w-0 items-center gap-3 text-cream">
                <span className={`${mono} flex size-8 shrink-0 items-center justify-center rounded-[4px] text-[15px] ${r.rank <= 3 ? "bg-lime text-ink" : "bg-white/10"}`}>{r.rank}</span>
                <span className="truncate">{r.player}</span>
              </span>
              {value ? <span className="shrink-0 text-white">{value(r)}</span> : null}
            </li>
          ))}
        </ol>
      ) : null}
      {!final && free > 0 ? (
        <p className="mt-3 rounded-[4px] bg-lime px-3 py-2.5 text-[17px] font-medium text-ink">
          {creators ? "Entries are being judged" : free === 10 ? "All 10 places are open" : `${free} of 10 places still open`}
        </p>
      ) : null}
    </div>
  );
}

export function ChampionshipBoards({ final, boards }: { final: boolean; boards: { traders: Row[]; referrers: Row[]; creators: Row[] } }) {
  const amount = (r: Row) => naira(final ? (r.prize_ngn ?? 0) : (r.total_ngn ?? 0));
  return (
    <section aria-labelledby="board" className="bg-black pt-16 lg:pt-28">
      <div className={shell}>
        <h2 id="board" className={`${h2} text-white`}>
          {final ? "Final results" : "Leaderboard"}
        </h2>
        <p className="mt-4 max-w-[640px] text-[17px] leading-[1.45] text-cream/80 lg:text-[19px]">
          {final ? "Confirmed after checks and appeals." : "Updated every minute, and confirmed after the contest ends."} Names stay hidden. Send “my ranking” on WhatsApp to see yours.
        </p>
        <div className="mt-8 grid items-start gap-3 lg:mt-12 lg:grid-cols-3">
          <Board title="Traders" rows={boards.traders} value={amount} final={final} />
          <Board title="Referrers" rows={boards.referrers} value={amount} final={final} />
          <Board title="Creators" rows={boards.creators} value={final ? (r) => naira(r.prize_ngn ?? 0) : undefined} creators final={final} />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

export function ChampionshipQuestions({ dates }: { dates: string | null }) {
  const qa: [string, ReactNode][] = [
    ["Who can enter?", "Anyone aged 18 or over who lives in Nigeria and has a verified Ponte account. Ponte staff and testers cannot win."],
    ["When does it run?", dates ? `${dates}, Lagos time. That is 35 days.` : "It runs for 35 days. The dates will be announced soon."],
    [
      "When do winners get paid?",
      "Provisional results come out after the contest ends, and you then have 48 hours to appeal by sending “appeal” and your reason on WhatsApp. After checks and appeals, prizes are paid in naira to the winner’s own bank account.",
    ],
    ["How do I check my place?", "Send “my ranking”, “my referral volume”, “my entries” or “my prize” to Ponte on WhatsApp. Send “championship” or “leaderboard” to follow the contest."],
    ["Are prizes separate from referral earnings?", "Yes. Contest prizes are separate from anything you earn from referrals."],
    [
      "Who runs it?",
      <>
        Ponte Digital LTD. Questions:{" "}
        <a className="underline underline-offset-4" href={`mailto:${SUPPORT_EMAIL}`}>
          {SUPPORT_EMAIL}
        </a>
        . Read the{" "}
        <a className="underline underline-offset-4" href={asset("/championship/rules")}>
          official rules
        </a>{" "}
        or{" "}
        <a className="underline underline-offset-4" href={asset("/ponte-championship-rules.pdf")} download>
          download the PDF
        </a>
        .
      </>,
    ],
  ];
  return (
    <section aria-labelledby="questions" className="bg-black pt-16 lg:pt-28">
      <div className={`${shell} grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16`}>
        <h2 id="questions" className={`${h2} text-white`}>
          Questions
        </h2>
        <div className="border-b border-white/15">
          {qa.map(([q, a]) => (
            <details key={q} className="group border-t border-white/15">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-3 text-[20px] font-medium leading-[1.25] text-white [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="text-[30px] leading-none text-lime transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[620px] pb-6 text-[17px] leading-[1.5] text-cream/85">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

export function ChampionshipClosing({ total, ends, open }: { total: number; ends: string | null; open: boolean }) {
  if (!open) return <div id="join-last" className="h-16 bg-black" />;
  return (
    <section aria-labelledby="championship-join" className="bg-black px-2 pb-10 pt-16 lg:px-4 lg:pb-16 lg:pt-28">
      <div className="on-lime rounded-[14px] bg-lime px-4 py-10 text-center text-ink lg:py-20">
        <h2 id="championship-join" className={`${display} text-[clamp(2.6rem,11vw,6rem)] font-medium leading-[0.96] tracking-[-0.035em]`}>
          {naira(total)}
          <br />
          to be won
        </h2>
        <p className="mt-4 text-[19px] leading-[1.4]">{ends ? `Trade, refer or create. It ends ${ends}.` : "Trade, refer or create."}</p>
        <div id="join-last" className="mt-7">
          <Join place="closing" className="w-full max-w-[420px]" />
        </div>
      </div>
      <StickyJoin note={ends ? `${naira(total)} in prizes. Ends ${ends}.` : `${naira(total)} in prizes.`} />
    </section>
  );
}
