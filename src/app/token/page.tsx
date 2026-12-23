import type { Metadata } from "next";
import { LegalPage, List, Section } from "@/components/site/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "$PONTE token: launch and holdings disclosure",
  description: "How $PONTE launched on Robinhood Chain, how much of the supply Ponte Digital LTD bought at launch, what those tokens are for, and where to check it.",
  alternates: { canonical: "/token" },
};

/*
 * Every figure on this page was read from Robinhood Chain on 23 December 2026 (Blockscout and the public RPC):
 * the creation transaction, the token's own buyTaxRate / sellTaxRate / taxExpirationTime / owner / mainPool,
 * and the creator wallet's token transfers. Change a figure only after re-reading it from the chain.
 */
const TOKEN_ADDRESS = "0xdDB12bcd43771b34EB1A69F09a69D3010E0c7777";
const CREATOR_WALLET = "0x042F292b0Ad3B124b0ed6EB1199feb11B2952CE4";
const POOL = "0x3f3D24159E73fb43AC60104BFB6eF3282FAB374C";
const CREATION_TX = "0x355e83028a096ab4cf7c8ee2a4ab52f54654a6430d3d1914d1c868e6411a01da";

const EXPLORER = "https://robinhoodchain.blockscout.com";
const link = "break-all font-mono text-[14px] text-lime underline";
const addr = (a: string) => (
  <a className={link} href={`${EXPLORER}/address/${a}`} rel="noopener noreferrer">
    {a}
  </a>
);
const mail = <a className="text-lime underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

export default function TokenPage() {
  return (
    <LegalPage eyebrow="Token" title="$PONTE launch and holdings disclosure" updated="23 December 2026">
      <Section title="Summary">
        <p>
          $PONTE launched on Robinhood Chain through the Flap launchpad on 23 December 2026. In the transaction that created the token, Ponte
          Digital LTD bought <b>80% of the total supply</b> (800,000,000 $PONTE) for 6.71875 ETH. The other 20% went into a Uniswap V2 pool in
          the same transaction, and that pool is where the public trades.
        </p>
      </Section>

      <Section title="Token facts">
        <List
          items={[
            <>Contract: {addr(TOKEN_ADDRESS)}</>,
            "Network: Robinhood Chain (chain ID 4663)",
            "Total supply: 1,000,000,000 $PONTE",
            <>
              Created: 23 December 2026, 22:00 UTC, in{" "}
              <a className={link} href={`${EXPLORER}/tx/${CREATION_TX}`} rel="noopener noreferrer">
                this transaction
              </a>
            </>,
            <>Trading pool: Uniswap V2, {addr(POOL)}</>,
            "Tax: 3% on every buy and 3% on every sell. The contract sets the tax period to 100 years, so treat the tax as permanent.",
            <>Tax recipient: the project&apos;s share of the tax is paid to {addr(CREATOR_WALLET)}. None of it is set to go to burns, holder dividends or liquidity.</>,
            "The token contract has no owner: its owner address is the zero address.",
          ]}
        />
      </Section>

      <Section title="What Ponte bought, and where those tokens are">
        <List
          items={[
            <>The wallet that created the token, {addr(CREATOR_WALLET)}, received 800,000,000 $PONTE in the creation transaction. That purchase completed the Flap bonding curve, so there was no public sale on the curve.</>,
            "From 22:17 UTC on 23 December 2026 that wallet sent those tokens on to other wallets, mostly in amounts of 1% to 3% of the supply each. Within an hour of launch it held no $PONTE.",
            "Those transfers are public. Open the creator wallet on the explorer and follow its token transfers to see every receiving wallet.",
            "Ponte has not yet published which receiving wallet belongs to which allocation below. As of this update the largest holders other than the pool are ordinary wallets, not lock or vesting contracts.",
          ]}
        />
      </Section>

      <Section title="What the 80% is for">
        <p>Ponte Digital LTD has allocated the tokens it bought as follows. Each figure is a share of the total supply.</p>
        <List
          items={[
            <><b>Team: 10%.</b> Available from launch.</>,
            <><b>Growth: 40%.</b> For influencer (KOL) marketing, platform marketing, airdrops and over-the-counter sales. 10% is available from launch, then a further 10% each month.</>,
            <><b>Reserve: 30%.</b> Not to be used for six months, until 23 June 2027.</>,
          ]}
        />
        <p>
          So 20% of the supply is available to Ponte from launch, on top of the 20% in the pool. This schedule is Ponte&apos;s commitment. It is not
          enforced by a lock or vesting contract.
        </p>
      </Section>

      <Section title="Buying as a member of the public">
        <List
          items={[
            "Public buying and selling happens on the Uniswap V2 pool above. It started with 20% of the supply.",
            "Ponte paid 6.71875 ETH for its 80%. Public buyers pay the pool price, which started where the bonding curve ended.",
          ]}
        />
      </Section>

      <Section title="Check it yourself">
        <List
          items={[
            "Open the contract on the Robinhood Chain explorer to check the supply and the tax rates.",
            "Open the creation transaction to see the 800,000,000 $PONTE going to the creator wallet and 200,000,000 going to the pool.",
            "Open the creator wallet's token transfers to see where the 800,000,000 went.",
          ]}
        />
      </Section>

      <Section title="Risks">
        <List
          items={[
            "80% of the supply was bought by Ponte Digital LTD at launch. Those tokens now sit in many separate wallets, so holder lists and top-holder percentages on trackers understate how concentrated the supply is.",
            "The release schedule on this page is a commitment by Ponte, not a contract lock. A sale of even a few percent of the supply would move the price sharply.",
            "The pool started small, so prices can move quickly.",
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
