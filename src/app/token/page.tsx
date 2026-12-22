import type { Metadata } from "next";
import { LegalPage, List, Section } from "@/components/site/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "$PONTE token: launch and treasury disclosure",
  description: "How $PONTE launches on Robinhood Chain, how much Ponte Digital LTD holds, and every wallet it uses.",
  alternates: { canonical: "/token" },
};

/*
 * Filled in on launch day. Every value below is shown on the page exactly as written here.
 * DRAFT: not approved for publication.
 */
const TOKEN_ADDRESS: string | null = null; // known only once the token is created
const TREASURY_SAFE: string | null = null; // 2-of-3 Safe, created before launch
const CREATOR_WALLET: string | null = null; // wallet that creates the token and makes the creator purchase
const TREASURY_CAP = "80%";
const TAX = "3%";

const EXPLORER = "https://robinhoodchain.blockscout.com/address/";
const addr = (a: string | null, pending: string) =>
  a ? <a className="break-all font-mono text-[14px] text-lime underline" href={`${EXPLORER}${a}`} rel="noopener noreferrer">{a}</a> : <span className="text-grey">{pending}</span>;
const mail = <a className="text-lime underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

export default function TokenPage() {
  return (
    <LegalPage eyebrow="Token" title="$PONTE launch and treasury disclosure" updated="22 December 2026">
      <Section title="Summary">
        <p>
          $PONTE launches on Robinhood Chain through the Flap launchpad. Ponte Digital LTD will hold{" "}
          <b>{TREASURY_CAP} of the total supply</b>, bought on the bonding curve at the curve price in the token-creation transaction. Every wallet
          Ponte uses is listed on this page, and together they count as one holder.
        </p>
      </Section>

      <Section title="Token facts">
        <List
          items={[
            <>Contract: {addr(TOKEN_ADDRESS, "published here at launch")}</>,
            "Network: Robinhood Chain (chain ID 4663)",
            "Total supply: 1,000,000,000 $PONTE, fixed. No further tokens can be minted.",
            "Launch: Flap bonding curve. When 80% of the supply has been sold on the curve, 20% of the supply and the ETH raised move into a Uniswap V2 pool.",
            "Ponte's purchase at creation buys the whole curve, so $PONTE moves to the Uniswap V2 pool in the same transaction. The pool starts with about 6.45 ETH and 20% of the supply.",
            <>Tax: {TAX} on every buy and every sell, on the curve and on the pool. Plain transfers between wallets are not taxed.</>,
            <>Tax goes to the Ponte treasury Safe: {addr(TREASURY_SAFE, "address added before launch")}. Flap keeps a share of each tax payment.</>,
          ]}
        />
      </Section>

      <Section title="What Ponte buys at launch">
        <List
          items={[
            <>Ponte Digital LTD buys <b>{TREASURY_CAP} of the supply</b> with a purchase inside the token-creation transaction, at the curve price, from {addr(CREATOR_WALLET, "the creator wallet (address added before launch)")}.</>,
            "That purchase pays the same tax and fees as any other buy.",
            "Straight after launch the tokens move to the treasury Safe, which needs 2 of 3 owners to approve any transaction.",
            <>Ponte&apos;s total holding across all its wallets will not exceed {TREASURY_CAP} of the supply.</>,
            "Ponte does not use any other wallet to buy, sell or hold $PONTE. Any new wallet will be listed here before it is used.",
          ]}
        />
      </Section>

      <Section title="Buying as a member of the public">
        <List
          items={[
            "Because Ponte's purchase completes the bonding curve, public buying happens on the Uniswap V2 pool, from the block after creation.",
            "There is no whitelist, no per-wallet limit and no waiting period.",
            "Ponte bought the curve at the curve's published prices. Public buyers pay the pool price, which starts where the curve ended.",
          ]}
        />
      </Section>

      <Section title="How the treasury share will be used">
        <p>
          How the treasury share is allocated, and any lock or vesting schedules, will be published on this page before
          any of those tokens leave the treasury Safe.
        </p>
      </Section>

      <Section title="Check it yourself">
        <List
          items={[
            "Open the contract on the Robinhood Chain explorer to check the supply and the tax.",
            `Add up the balances of the wallets listed on this page. The total should not exceed ${TREASURY_CAP} of the supply.`,
            "Open the treasury Safe to see its owners and approval threshold.",
          ]}
        />
      </Section>

      <Section title="Risks">
        <List
          items={[
            `Ponte Digital LTD holds ${TREASURY_CAP} of the supply, which is every token outside the liquidity pool at launch. A sale of even a few percent of the supply would move the price sharply.`,
            "After migration the pool starts small, so prices can move quickly.",
            "Nothing on this page is investment advice or a promise of price, returns or listings. Only buy what you can afford to lose.",
            "$PONTE does not give ownership of Ponte Digital LTD.",
          ]}
        />
      </Section>

      <Section title="Questions">
        <p>Email {mail}.</p>
      </Section>
    </LegalPage>
  );
}
