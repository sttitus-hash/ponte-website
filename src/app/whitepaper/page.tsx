import type { Metadata } from "next";
import Image from "next/image";
import { LegalPage, List, Section } from "@/components/site/LegalPage";
import { asset } from "@/lib/asset";
import { WHITEPAPER } from "@/lib/site";

const summary =
  "Ponte Pay's financial ecosystem and planned token arrangements: operating history, products, business model, the proposed $PONTE token economics, roadmap, governance and risks.";

export const metadata: Metadata = {
  title: "Ponte Pay Whitepaper",
  description: summary,
  alternates: { canonical: "/whitepaper" },
};

/** The six parts of the document, as its own contents page lists them. */
const parts: { title: string; chapters: string }[] = [
  { title: "Foundations", chapters: "Executive summary, operating history, market opportunity, competitive positioning" },
  { title: "The Ponte ecosystem", chapters: "Ecosystem overview, AI-powered WhatsApp Ramp, P2P escrow marketplace, decentralised OTC trading, everyday financial services" },
  { title: "Infrastructure and trust", chapters: "Technology architecture, trust and security, Robinhood Chain and Flap" },
  { title: "Business and financial model", chapters: "Revenue model, unit economics, sustainable growth" },
  { title: "$PONTE token", chapters: "Token economics, supply and liquidity, staking and rewards, reward accounting" },
  { title: "Execution and governance", chapters: "Growth and adoption, roadmap, governance and compliance, risks and legacy transition, transparency, sources and official channels" },
];

export default function WhitepaperPage() {
  return (
    <LegalPage eyebrow="Resources" title="Ponte Pay Whitepaper" updated={`${WHITEPAPER.date} · Version ${WHITEPAPER.version}`}>
      <div className="grid items-start gap-8 sm:grid-cols-[220px_1fr]">
        <a href={WHITEPAPER.pdf} target="_blank" rel="noopener" aria-label="Open the Ponte Pay Whitepaper (PDF)" className="block overflow-hidden rounded-panel border border-white/10">
          <Image
            src={asset("/images/whitepaper-cover.webp")}
            alt="Cover of the Ponte Pay Whitepaper, version 1.2"
            width={880}
            height={1246}
            sizes="(min-width: 640px) 220px, 100vw"
            className="h-auto w-full"
            priority
          />
        </a>
        <div className="space-y-5">
          <p>{summary}</p>
          <p className="text-mono-12 normal-case tracking-normal text-grey">
            PDF · {WHITEPAPER.pages} pages · A4 · about 4 MB
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-3">
            <a className="text-lime underline" href={WHITEPAPER.pdf} target="_blank" rel="noopener">
              Read the whitepaper
            </a>
            <a className="text-lime underline" href={WHITEPAPER.pdf} download>
              Download (PDF)
            </a>
          </p>
        </div>
      </div>

      <Section title="What it covers">
        <List
          items={parts.map((p) => (
            <>
              <b>{p.title}.</b> {p.chapters}.
            </>
          ))}
        />
      </Section>

      <Section title="Reading it">
        <p>
          The whitepaper distinguishes operating history from planned services, and sets out the proposed token economics,
          rewards methodology and disclosure framework. Financial illustrations explain the methodology; they are not
          forecasts or promises.
        </p>
        <p>
          Product availability, token deployment and rewards are subject to applicable law, final terms and technical
          readiness. The document is not an offer to acquire financial assets; no returns, licences or third-party
          endorsements are guaranteed.
        </p>
      </Section>
    </LegalPage>
  );
}
