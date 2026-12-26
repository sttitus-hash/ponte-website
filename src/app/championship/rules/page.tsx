import type { Metadata } from "next";
import { LegalPage, List, Section } from "@/components/site/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ponte Championship Rules",
  description: "Official rules of the Ponte Championship: 35 days, three groups, top 10 in each, ₦15,000,000 in prizes.",
  alternates: { canonical: "/championship/rules" },
  robots: { index: false, follow: false },
};

const mail = <a className="text-lime underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
const n = (v: number) => "₦" + v.toLocaleString("en-NG");

function Prizes({ rows }: { rows: number[] }) {
  return (
    <List items={[
      `1st: ${n(rows[0])}`, `2nd: ${n(rows[1])}`, `3rd: ${n(rows[2])}`, `4th: ${n(rows[3])}`, `5th: ${n(rows[4])}`,
      `6th to 10th: ${n(rows[5])} each`, `Total: ${n(rows.slice(0, 5).reduce((a, b) => a + b, 0) + rows[5] * 5)}`,
    ]} />
  );
}

export default function ChampionshipRulesPage() {
  return (
    <LegalPage eyebrow="Ponte Championship" title="Official Rules" updated="26 December 2026">
      <p>
        <a className="text-lime underline" href="/ponte-championship-rules.pdf" download>Download these rules (PDF)</a> <span className="text-grey">The PDF is dated 21 December. Where it differs, the rules on this page apply.</span>
      </p>

      <Section title="1. The organiser">
        <p>
          The Ponte Championship (the &quot;Championship&quot;) is run by Ponte Digital LTD (formerly VetMe Digital LTD),
          RC 8472561 (&quot;Ponte&quot;, &quot;we&quot;). By taking part you agree to these rules, Ponte&apos;s terms of use and our
          privacy policy.
        </p>
      </Section>

      <Section title="2. When it runs">
        <List items={[
          <>The Championship lasts <b>35 days</b>, from 00:00 on the start date to 23:59:59 on the 35th day, <b>Lagos time (WAT)</b>.</>,
          "The start date is announced on this website and in the Ponte WhatsApp chat before it begins.",
          "For progress updates the 35 days are split into five weeks. There are no weekly prizes: everything counts towards one total for the whole Championship.",
        ]} />
      </Section>

      <Section title="3. Who can take part">
        <List items={[
          "You must be 18 or over on the start date and live in Nigeria.",
          "You need a Ponte account with completed identity verification to win a prize as a trader or referrer. Creators must complete verification before a prize is paid.",
          "Ponte employees, contractors working on the Championship, testers, and anyone acting for them, and the accounts they control, cannot win.",
          "One person, one account. Prizes are paid only to the verified account holder.",
        ]} />
      </Section>

      <Section title="4. Prizes">
        <p>Prizes total <b>{n(15_000_000)}</b>, paid in naira. The top 10 in each group win:</p>
        <p className="font-medium text-white">Top traders ({n(6_000_000)})</p>
        <Prizes rows={[1_800_000, 1_200_000, 900_000, 600_000, 450_000, 210_000]} />
        <p className="font-medium text-white">Top referrers ({n(4_500_000)})</p>
        <Prizes rows={[1_500_000, 900_000, 600_000, 450_000, 300_000, 150_000]} />
        <p className="font-medium text-white">Top content creators ({n(4_500_000)})</p>
        <Prizes rows={[1_500_000, 1_125_000, 750_000, 375_000, 225_000, 105_000]} />
        <List items={[
          "There is no minimum amount to win: the 10 highest eligible people in each group win.",
          "You can win in more than one group (for example as a trader and as a referrer), but only one prize per group.",
          "Championship prizes are separate from referral earnings and are not subject to the referral withdrawal minimum.",
        ]} />
      </Section>

      <Section title="5. Traders">
        <List items={[
          "Every buy and sell order on Ponte that is completed and settled during the Championship counts. Your score is the total value of your settled orders over the 35 days.",
          "Orders that fail, are cancelled, expire unpaid, are reversed or refunded do not count. If an order is later reversed, it is removed from your total.",
          "An order counts in the period in which it settled (for a sell, when the naira payout reached you).",
          "Ties are decided by: more weeks with at least one settled order, then more days with a settled order, then whoever reached the tied total first.",
        ]} />
      </Section>

      <Section title="6. Referrers">
        <List items={[
          "Your score is the total settled order value, during the Championship, of the people you referred with your Ponte referral link. You do not need to trade yourself.",
          "Each customer has one referrer: the person whose link they first registered with. Referrals are not reassigned, and referring yourself does not count.",
          "Registrations and verifications alone earn nothing in the Championship; only the trading of people you referred counts.",
          "If a referred person is disqualified, their trading no longer counts for you.",
          "Ties are decided by: more referred people who traded, then more weeks with referred trading, then whoever reached the tied total first.",
        ]} />
      </Section>

      <Section title="7. Content creators">
        <List items={[
          <>Post original content about using Ponte (videos, threads, tutorials or reviews) on TikTok, Instagram, X, YouTube or Facebook. Tag <b>@getponte</b>, use <b>#PonteChampionship</b> and include the Ponte website or WhatsApp link.</>,
          <>You must follow <b>@getponte</b> on X, and keep following until the results are final. We may ask for your X username to check this before a prize is paid.</>,
          <>Enter each post by sending <b>submit</b> followed by the post&apos;s link in the Ponte WhatsApp chat, before the Championship ends. Up to 10 entries per person. Keep entries public until the results are final.</>,
          "Our team accepts or rejects each entry (with a reason). Accepted entries are scored from 0 to 100 by judges on: content quality and educational value (30%), genuine audience engagement (25%) and originality and creativity (20%). Attributed new customers (25%) will only be used if Ponte announces it before the start; otherwise its weight is shared across the other three in proportion.",
          "Your score is your best accepted entry, averaged across judges. Ties are decided by: content quality, then originality, then the earliest accepted entry.",
          "Content must be accurate and must not be misleading, plagiarised, use fake engagement or promise returns. Declare any paid relationship where the platform or law requires it.",
        ]} />
      </Section>

      <Section title="8. Fair play">
        <List items={[
          "Only genuine orders made for your own needs count. Fake, circular or self-dealing volume, orders split or repeated just to climb the board, multiple or linked accounts, stolen or borrowed identities, and fake engagement are not allowed.",
          "We review leading entries and may remove orders, entries or referrals that break these rules, and disqualify the people involved. Decisions are recorded and can be appealed (section 10).",
          "If a winner is disqualified, the next eligible person moves up. If a group does not have 10 eligible people, the remaining prizes are not awarded.",
        ]} />
      </Section>

      <Section title="9. Leaderboards">
        <List items={[
          <>Leaderboards are on this website and in WhatsApp (send <b>leaderboard</b>, <b>my ranking</b>, <b>my referral volume</b>, <b>my entries</b> or <b>my prize</b>). Names are hidden: everyone appears as an anonymous player name.</>,
          "Leaderboards are provisional and update every few minutes. A position on a leaderboard is not a confirmed prize.",
        ]} />
      </Section>

      <Section title="10. Results and appeals">
        <List items={[
          "After the Championship ends we wait 24 hours for late settlements, check every leading position (eligibility and fair play) and publish provisional results.",
          <>You then have <b>48 hours</b> to appeal: send <b>appeal</b> followed by your reason in the Ponte WhatsApp chat, or email {mail}. We review every appeal and reply.</>,
          "After appeals are decided the results become final.",
        ]} />
      </Section>

      <Section title="11. Payment">
        <List items={[
          "Prizes are paid in naira by bank transfer to an account in the winner's own name, within 7 business days of the results becoming final and the winner giving correct bank details.",
          "Prize amounts are fixed in naira as listed above (set at ₦1,500 per US$1 of the original US$10,000 prize pool) and do not change with exchange rates.",
          "We will contact winners in the Ponte WhatsApp chat. We will never ask for your PIN, password or a payment to release a prize.",
          "Winners are responsible for any taxes that apply to them.",
        ]} />
      </Section>

      <Section title="12. Changes and other terms">
        <List items={[
          "Once the Championship has started, the scoring, prizes and dates will not be changed except to correct an obvious error or where the law requires it; any change will be announced here.",
          "We may pause or cancel the Championship if it is affected by fraud, a technical failure or a legal requirement. If we cancel, we will announce how any prizes are handled.",
          "Taking part does not guarantee a prize or any financial return. Only trade for your own genuine needs.",
          <>Questions: {mail}, or send <b>support</b> in the Ponte WhatsApp chat.</>,
        ]} />
      </Section>
    </LegalPage>
  );
}
