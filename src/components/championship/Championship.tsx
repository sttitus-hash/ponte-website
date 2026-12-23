import Image from "next/image";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Marker, Tag } from "@/components/ui/Primitives";
import { Reveal, RevealGroup, RevealLines } from "@/components/ui/Reveal";
import { Whatsapp } from "@/components/ui/icons";
import { asset } from "@/lib/asset";
import { links, SUPPORT_EMAIL } from "@/lib/site";

/**
 * Ponte Championship page sections. Layout only: every fact and figure comes from the page
 * (the approved prize tables or the live feed), so nothing here needs changing at launch.
 */

export type Row = { rank: number; player: string; total_ngn?: number; prize_ngn?: number };
export type Status = "upcoming" | "running" | "ended" | null;

export const naira = (n: number) => "₦" + Math.round(n).toLocaleString("en-NG");
const digits = (n: number) => Math.round(n).toLocaleString("en-NG");
const ORD = ["1st", "2nd", "3rd", "4th", "5th"];

const shell = "mx-auto w-full max-w-[1600px] px-gutter";

/** ₦ set in the display face beside Ponte Dot digits (the dot face is digits and capitals only). */
function Naira({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`inline-flex items-baseline whitespace-nowrap ${className}`}>
      <span className="mr-[0.06em] font-[family-name:var(--font-display)] text-[0.74em] font-normal leading-none">₦</span>
      <span className="font-[family-name:var(--font-dot)] leading-none tracking-[-0.03em]">{digits(value)}</span>
    </span>
  );
}

function SectionHead({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <Reveal as="p" className="flex items-center gap-2 text-mono-14 uppercase text-grey lg:text-mono-16">
          <Marker size={8} />
          {label}
        </Reveal>
        <RevealLines as="h2" lines={[title]} className="text-h2 mt-4 text-white" />
      </div>
      {children ? <Reveal className="max-w-[460px] text-[16px] leading-[1.5] text-cream/75 lg:text-right">{children}</Reveal> : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                        */
/* -------------------------------------------------------------------------- */

export function ChampionshipHero({
  name,
  status,
  total,
  dates,
}: {
  name: string;
  status: Status;
  total: number;
  dates: string | null;
}) {
  const label = status === "running" ? "Live now" : status === "ended" ? "Results" : "Coming soon";
  const words = name.split(" ");
  const lines = words.length > 1 ? [words.slice(0, -1).join(" "), words[words.length - 1]] : [name];
  return (
    <section aria-labelledby="championship-title" className="relative overflow-hidden bg-black">
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src={asset("/images/rays-poster.png")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_20%] opacity-80 lg:object-[60%_30%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.78)_0%,rgba(0,0,0,.5)_45%,#000_100%)] lg:bg-[linear-gradient(90deg,#000_0%,rgba(0,0,0,.82)_34%,rgba(0,0,0,.2)_72%,rgba(0,0,0,.45)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black" />
      </div>

      <div className={`${shell} relative grid gap-12 pb-14 pt-[132px] lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)] lg:items-end lg:gap-16 lg:pb-24 lg:pt-[210px]`}>
        <div>
          <Reveal immediate>
            <Tag>
              {status === "running" ? <span aria-hidden="true" className="mr-2 inline-block size-2 animate-pulse rounded-full bg-lime" /> : null}
              {label}
            </Tag>
          </Reveal>
          <RevealLines
            as="h1"
            id="championship-title"
            immediate
            delay={1}
            lines={lines}
            label={name}
            className="mt-6 font-[family-name:var(--font-display)] text-[clamp(3.25rem,2rem+6.2vw,7.75rem)] font-normal leading-[0.92] tracking-[-0.04em] text-white"
          />
          <Reveal as="p" immediate index={4} className="mt-7 max-w-[540px] text-[18px] leading-[1.45] text-cream/90 lg:text-body-l">
            35 days. Three ways to win. The top 10 traders, referrers and content creators share{" "}
            <span className="whitespace-nowrap text-lime">{naira(total)}</span>, paid in naira to their bank accounts.
          </Reveal>
          <Reveal as="p" immediate index={5} className="mt-5 flex items-center gap-2 text-mono-14 uppercase text-cream/70">
            <Marker size={8} />
            {dates ?? "Dates will be announced soon."}
          </Reveal>
          <Reveal immediate index={6} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href={links.whatsapp} circleIcon={<Whatsapp className="size-[18px]" />}>
              Join on WhatsApp
            </Button>
            <a
              href={asset("/championship/rules")}
              className="text-mono-14 uppercase text-cream underline decoration-cream/40 underline-offset-[6px] transition-colors hover:text-lime hover:decoration-lime"
            >
              Official rules
            </a>
          </Reveal>
        </div>

        <Reveal immediate index={5} className="rounded-panel border border-white/10 bg-black/55 p-6 backdrop-blur-md lg:p-9">
          <p className="flex items-center justify-between text-mono-14 uppercase text-grey lg:text-mono-16">
            <span>Total prizes</span>
            <span>Paid in naira</span>
          </p>
          <p className="mt-6 text-lime lg:mt-9">
            <Naira value={total} className="text-[clamp(2.5rem,1rem+7.4vw,4.75rem)] lg:text-[clamp(3rem,4.6vw,4.9rem)]" />
          </p>
          <dl className="mt-7 grid grid-cols-3 border-t border-white/10 lg:mt-10">
            {[
              ["35", "Days"],
              ["3", "Ways to win"],
              ["30", "Prizes"],
            ].map(([n, l], i) => (
              <div key={l} className={`pt-5 ${i ? "border-l border-white/10 pl-4 lg:pl-6" : ""}`}>
                <dt className="sr-only">{l}</dt>
                <dd>
                  <span className="block font-[family-name:var(--font-dot)] text-[2.25rem] leading-none text-white lg:text-[2.75rem]">{n}</span>
                  <span className="mt-2 block text-mono-12 text-grey" aria-hidden="true">
                    {l}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Three ways to win (prizes)                                                  */
/* -------------------------------------------------------------------------- */

type Tone = "lime" | "mint" | "cream";
const tones: Record<Tone, { panel: string; soft: string; rule: string; marker: string }> = {
  lime: { panel: "bg-lime", soft: "text-olive", rule: "border-ink/15", marker: "bg-forest" },
  mint: { panel: "bg-mint", soft: "text-forest", rule: "border-forest/20", marker: "bg-forest" },
  cream: { panel: "bg-cream", soft: "text-grey-dark", rule: "border-ink/12", marker: "bg-ink" },
};

function Way({
  tone,
  step,
  label,
  title,
  children,
  prizes,
  index,
}: {
  tone: Tone;
  step: string;
  label: string;
  title: string;
  children: ReactNode;
  prizes: number[];
  index: number;
}) {
  const t = tones[tone];
  const sum = prizes.reduce((a, b) => a + b, 0);
  return (
    <Reveal as="div" index={index} className={`on-lime flex flex-col rounded-panel ${t.panel} p-6 text-ink sm:p-8 lg:p-10`}>
      <div className={`flex items-center justify-between text-mono-14 uppercase lg:text-mono-16 ${t.soft}`}>
        <span className="flex items-center gap-2">
          <Marker size={8} color={t.marker} />
          {label}
        </span>
        <span>{step} / 03</span>
      </div>
      <h3 className="text-h2 mt-10 lg:mt-14">{title}</h3>
      <p className="mt-4 max-w-[440px] text-[16px] leading-[1.5] lg:min-h-[7.5em] lg:text-[17px]">{children}</p>

      <div className={`mt-8 border-t ${t.rule} pt-6`}>
        <p className={`text-mono-12 ${t.soft}`}>1st prize</p>
        <p className="mt-3">
          <Naira value={prizes[0]} className="text-[clamp(2.25rem,1.4rem+3.6vw,3.25rem)] lg:text-[clamp(2.1rem,3.1vw,3.4rem)]" />
        </p>
      </div>
      <ol className="mt-6" start={2}>
        {prizes.slice(1, 5).map((p, i) => (
          <li key={i} className={`flex items-baseline justify-between border-t ${t.rule} py-3 font-[family-name:var(--font-mono)] text-[15px] lg:text-[16px]`}>
            <span className={t.soft}>{ORD[i + 1]}</span>
            <span>{naira(p)}</span>
          </li>
        ))}
        <li className={`flex items-baseline justify-between border-t ${t.rule} py-3 font-[family-name:var(--font-mono)] text-[15px] lg:text-[16px]`}>
          <span className={t.soft}>6th–10th</span>
          <span>{naira(prizes[5])} each</span>
        </li>
      </ol>
      <p className={`mt-auto flex items-baseline justify-between border-t-2 border-ink pt-4 text-mono-14 uppercase lg:text-mono-16`}>
        <span>Total</span>
        <span className="normal-case">{naira(sum)}</span>
      </p>
    </Reveal>
  );
}

export function ChampionshipWays({ prizes }: { prizes: { traders: number[]; referrers: number[]; creators: number[] } }) {
  return (
    <section aria-label="Prizes" className="bg-black pt-16 lg:pt-24">
      <div className={shell}>
        <SectionHead label="Three ways to win" title="Prizes">
          Ten prizes on each board. Contest prizes are separate from referral earnings.
        </SectionHead>
        <div className="mt-10 grid gap-[10px] lg:mt-14 lg:grid-cols-3">
          <Way tone="lime" step="01" label="Top traders" title="Trade" prizes={prizes.traders} index={0}>
            Every completed buy and sell on Ponte during the 35 days adds to your total. The highest totals win.
          </Way>
          <Way tone="mint" step="02" label="Top referrers" title="Refer" prizes={prizes.referrers} index={1}>
            The trading of the people you referred adds to your referrer total. Get your link by sending <Cmd>referral link</Cmd> on WhatsApp.
          </Way>
          <Way tone="cream" step="03" label="Top content creators" title="Create" prizes={prizes.creators} index={2}>
            Post about Ponte on TikTok, Instagram, X, YouTube or Facebook, then send <Cmd>submit</Cmd> followed by the link on WhatsApp. Entries are
            judged on quality, engagement and originality.
          </Way>
        </div>
      </div>
    </section>
  );
}

/** An inline WhatsApp command on a light panel. */
function Cmd({ children }: { children: ReactNode }) {
  return <span className="whitespace-nowrap rounded-[3px] bg-ink/10 px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[0.9em]">{children}</span>;
}

/* -------------------------------------------------------------------------- */
/* Leaderboard (shown once the contest is running or over)                     */
/* -------------------------------------------------------------------------- */

function Board({ title, rows, value, empty }: { title: string; rows: Row[]; value?: (r: Row) => string; empty: string }) {
  return (
    <div className="h-full rounded-panel border border-card-stroke bg-card p-6 lg:p-8">
      <h3 className="flex items-center gap-2 text-mono-14 uppercase text-grey lg:text-mono-16">
        <Marker size={8} />
        {title}
      </h3>
      {rows.length === 0 ? (
        <p className="mt-8 text-[16px] leading-[1.5] text-cream/70">{empty}</p>
      ) : (
        <ol className="mt-6">
          {rows.map((r) => (
            <li key={r.rank + r.player} className="flex items-center justify-between gap-4 border-t border-card-stroke py-3 first:border-t-0">
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className={`flex size-7 shrink-0 items-center justify-center rounded-[2px] font-[family-name:var(--font-mono)] text-[13px] ${
                    r.rank <= 3 ? "bg-lime text-ink" : "bg-white/5 text-grey"
                  }`}
                >
                  {r.rank}
                </span>
                <span className={`truncate text-[16px] ${r.rank <= 3 ? "text-white" : "text-cream/85"}`}>{r.player}</span>
              </span>
              {value ? <span className={`shrink-0 font-[family-name:var(--font-mono)] text-[15px] ${r.rank === 1 ? "text-lime" : "text-cream"}`}>{value(r)}</span> : null}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function ChampionshipBoards({
  final,
  boards,
}: {
  final: boolean;
  boards: { traders: Row[]; referrers: Row[]; creators: Row[] };
}) {
  const amount = (r: Row) => naira(final ? r.prize_ngn ?? 0 : r.total_ngn ?? 0);
  return (
    <section aria-label={final ? "Final results" : "Leaderboard"} className="bg-black pt-16 lg:pt-24">
      <div className={shell}>
        <SectionHead label={final ? "Confirmed" : "Provisional"} title={final ? "Final results" : "Leaderboard"}>
          {final ? "Confirmed after checks and appeals." : "Provisional: updated every minute, confirmed after the contest ends."} Names are hidden; send{" "}
          <span className="font-[family-name:var(--font-mono)] text-lime">my ranking</span> on WhatsApp to see your player name.
        </SectionHead>
        <RevealGroup className="mt-10 grid gap-[10px] lg:mt-14 lg:grid-cols-3">
          <Reveal className="h-full">
            <Board title="Top traders" rows={boards.traders} empty="No trades yet. Be the first!" value={amount} />
          </Reveal>
          <Reveal index={1} className="h-full">
            <Board title="Top referrers" rows={boards.referrers} empty="No referred trading yet." value={amount} />
          </Reveal>
          <Reveal index={2} className="h-full">
            <Board title="Top creators" rows={boards.creators} empty="Entries are being judged." value={final ? (r) => naira(r.prize_ngn ?? 0) : undefined} />
          </Reveal>
        </RevealGroup>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* WhatsApp commands                                                           */
/* -------------------------------------------------------------------------- */

const COMMANDS = ["championship", "leaderboard", "my ranking", "my referral volume", "my entries", "my prize"];

export function ChampionshipWhatsApp() {
  return (
    <section aria-labelledby="championship-wa" className="bg-black pt-[10px]">
      <div className={shell}>
        <div className="grid gap-10 rounded-panel bg-forest p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16 lg:p-14">
          <div>
            <Reveal as="p" className="flex items-center gap-2 text-mono-14 uppercase text-mint lg:text-mono-16">
              <Whatsapp className="size-4" />
              On WhatsApp
            </Reveal>
            <RevealLines as="h2" id="championship-wa" lines={["Follow it all", "from one chat."]} className="text-h2 mt-5 text-white" />
            <Reveal as="p" index={2} className="mt-5 max-w-[440px] text-[17px] leading-[1.5] text-mint/85">
              Send any of these to Ponte on WhatsApp.
            </Reveal>
            <Reveal index={3} className="mt-8">
              <Button href={links.whatsapp} circleIcon={<Whatsapp className="size-[18px]" />}>
                Join on WhatsApp
              </Button>
            </Reveal>
          </div>
          <RevealGroup className="flex flex-wrap gap-[10px]" gap={0.05}>
            {COMMANDS.map((c, i) => (
              <Reveal key={c} index={i} className="inline-flex items-center gap-3 rounded-[4px] bg-ink px-4 py-3.5 font-[family-name:var(--font-mono)] text-[15px] text-cream lg:px-5 lg:py-4 lg:text-[17px]">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" />
                {c}
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Results and payment                                                         */
/* -------------------------------------------------------------------------- */

export function ChampionshipTimeline() {
  const steps: [string, ReactNode][] = [
    ["Contest", "Trading, referrals and creator entries count for 35 days."],
    ["Provisional results", "Provisional results are published after the contest ends."],
    [
      "Appeals",
      <>
        You then have 48 hours to appeal by sending <span className="font-[family-name:var(--font-mono)] text-lime">appeal</span> followed by your reason on WhatsApp.
      </>,
    ],
    ["Confirmed and paid", "After checks and appeals the results are confirmed and prizes are paid in naira to the winner's own bank account."],
  ];
  return (
    <section aria-label="Results and payment" className="bg-black pt-16 lg:pt-24">
      <div className={shell}>
        <SectionHead label="After the contest" title="Results and payment" />
        <ol className="mt-10 grid gap-[10px] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {steps.map(([title, body], i) => (
            <Reveal as="li" key={title} index={i} className="flex flex-col rounded-panel border border-card-stroke bg-card p-6 lg:p-8">
              <div className="flex items-center gap-4">
                <span className="font-[family-name:var(--font-dot)] text-[2.5rem] leading-none text-lime">0{i + 1}</span>
                <span aria-hidden="true" className="h-px flex-1 bg-divider" />
                <Marker size={8} color={i === steps.length - 1 ? "bg-lime" : "bg-grey-dark"} />
              </div>
              <h3 className="text-tab-title mt-8 text-white">{title}</h3>
              <p className="mt-3 text-[16px] leading-[1.5] text-cream/75">{body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Who can win                                                                 */
/* -------------------------------------------------------------------------- */

function Mark({ ok }: { ok: boolean }) {
  return (
    <span aria-hidden="true" className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-[2px] ${ok ? "bg-lime text-ink" : "bg-white/8 text-grey"}`}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        {ok ? (
          <path d="M2.5 7.4 5.6 10.5 11.5 3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M3.5 3.5 10.5 10.5M10.5 3.5 3.5 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        )}
      </svg>
    </span>
  );
}

export function ChampionshipEligibility() {
  const rows: [boolean, string][] = [
    [true, "You must be 18 or over, live in Nigeria and have a verified Ponte account."],
    [false, "Ponte staff and testers cannot win."],
    [false, "Fake, duplicate or self-referred accounts, and trading done only to climb the board, are disqualified."],
  ];
  return (
    <section aria-labelledby="championship-who" className="bg-black pt-16 lg:pt-24">
      <div className={`${shell} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16`}>
        <div>
          <Reveal as="p" className="flex items-center gap-2 text-mono-14 uppercase text-grey lg:text-mono-16">
            <Marker size={8} />
            Eligibility
          </Reveal>
          <RevealLines as="h2" id="championship-who" lines={["Who can win"]} className="text-h2 mt-4 text-white" />
        </div>
        <ul className="border-t border-card-stroke">
          {rows.map(([ok, text], i) => (
            <Reveal as="li" key={text} index={i} className="flex gap-4 border-b border-card-stroke py-6 text-[17px] leading-[1.5] text-cream/90 lg:gap-5 lg:py-7 lg:text-[19px]">
              <Mark ok={ok} />
              <span>
                <span className="sr-only">{ok ? "Required: " : "Not allowed: "}</span>
                {text}
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Closing band                                                                */
/* -------------------------------------------------------------------------- */

export function ChampionshipClosing({ total }: { total: number }) {
  return (
    <section aria-labelledby="championship-join" className="bg-black pb-16 pt-16 lg:pb-24 lg:pt-24">
      <div className={shell}>
        <div className="on-lime relative overflow-hidden rounded-panel bg-lime p-6 text-ink sm:p-10 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <p className="flex items-center gap-2 text-mono-14 uppercase text-olive lg:text-mono-16">
                <Marker size={8} color="bg-forest" />
                {naira(total)} in prizes
              </p>
              <RevealLines as="h2" id="championship-join" lines={["35 days.", "Three ways to win."]} className="text-h1 mt-6" />
            </div>
            <div className="flex flex-col items-start gap-6 lg:items-end">
              <Button href={links.whatsapp} variant="ink" circleIcon={<Whatsapp className="size-[18px]" />}>
                Join on WhatsApp
              </Button>
              <p className="flex flex-wrap gap-x-6 gap-y-3 text-mono-14 uppercase">
                <a href={asset("/championship/rules")} className="underline decoration-ink/40 underline-offset-[6px] hover:decoration-ink">
                  Official rules
                </a>
                <a href={asset("/ponte-championship-rules.pdf")} download className="underline decoration-ink/40 underline-offset-[6px] hover:decoration-ink">
                  Download the rules (PDF)
                </a>
              </p>
            </div>
          </div>
        </div>
        <p className="mt-8 max-w-[760px] text-[14px] leading-[1.6] text-grey">
          Run by Ponte Digital LTD. Questions:{" "}
          <a className="text-cream underline underline-offset-4 hover:text-lime" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          . Read the{" "}
          <a className="text-cream underline underline-offset-4 hover:text-lime" href={asset("/championship/rules")}>
            full rules
          </a>
          .
        </p>
      </div>
    </section>
  );
}
