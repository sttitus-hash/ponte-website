import type { Metadata } from "next";
import { LegalPage, List, Section } from "@/components/site/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Referral Programme Terms",
  description: "How Ponte's referral programme works: earning $1 per successful referral and withdrawing your earnings.",
  alternates: { canonical: "/referral-terms" },
};

const mail = <a className="text-lime underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

export default function ReferralTermsPage() {
  return (
    <LegalPage eyebrow="Legal" title="Referral Programme Terms" updated="3 December 2026">
      <Section title="The programme">
        <p>
          The Ponte referral programme is run by Ponte Digital LTD (formerly VetMe Digital LTD), RC 8472561. By
          sharing your referral link you agree to these terms.
        </p>
      </Section>

      <Section title="Your referral link">
        <List
          items={[
            <>Ask our WhatsApp assistant for your <b>referral link</b> at any time.</>,
            "A friend is counted as your referral when they open Ponte through your link and register.",
            "Each person can only be referred once, by one person.",
          ]}
        />
      </Section>

      <Section title="Earning rewards">
        <List
          items={[
            <>You earn <b>$1 (one US dollar)</b> for each <b>successful referral</b>.</>,
            "A referral is successful when your friend completes identity verification on Ponte, including the BVN check.",
            "Friends who register but do not finish verification are shown as pending and do not earn a reward until they finish.",
            <>Ask the assistant for your <b>referral earnings</b> to see your balance and how many successful referrals you have.</>,
          ]}
        />
      </Section>

      <Section title="Withdrawing your earnings">
        <List
          items={[
            <>You can withdraw your earnings once you have <b>20 successful referrals</b>. Ponte may allow an earlier withdrawal in some cases.</>,
            <>To withdraw, type <b>withdraw referral earnings</b> in the Ponte WhatsApp chat and send your bank details (bank name, account number and account name), or use the bank account you already saved with Ponte.</>,
            "Withdrawals are processed within 24 hours, and you will get a message when yours is paid.",
            "Make sure your bank details are correct and in your own name. We are not responsible for payments sent to details you gave us incorrectly.",
          ]}
        />
      </Section>

      <Section title="Fair use">
        <List
          items={[
            "Referrals must be real, separate people who use Ponte for themselves.",
            "Fake accounts, duplicate accounts, accounts created with someone else's identity, or referring yourself do not count.",
            "If we find a referral that breaks these terms, we may remove it, withhold or reverse the reward, and close the accounts involved.",
            "Do not send spam or make misleading claims about Ponte when sharing your link.",
          ]}
        />
      </Section>

      <Section title="Changes and ending the programme">
        <p>
          We may change these terms, the reward or the withdrawal threshold, or end the programme. We will post
          changes here with a new date and tell you in WhatsApp. Rewards you have already earned for successful
          referrals before a change will still be paid under the terms that applied when you earned them.
        </p>
      </Section>

      <Section title="Questions">
        <p>Email {mail}, or send <b>support</b> in the Ponte WhatsApp chat.</p>
      </Section>
    </LegalPage>
  );
}
