import type { Metadata } from "next";
import { LegalPage, List, Section } from "@/components/site/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Ponte collects, uses and protects your personal information, including your BVN and NIN.",
  alternates: { canonical: "/privacy" },
};

const mail = <a className="text-lime underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" updated="27 December 2026">
      <Section title="Who we are">
        <p>
          Ponte is operated by <b>Ponte Digital LTD</b> (formerly VetMe Digital LTD), a company registered in Nigeria
          with the Corporate Affairs Commission, RC 8472561 (&ldquo;Ponte&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
          We are the data controller for the personal information described in this policy.
        </p>
        <p>
          This policy explains what personal information we collect when you use Ponte, including our WhatsApp
          assistant and this website, why we collect it, who we share it with, and your rights. We process personal
          information in line with the Nigeria Data Protection Act 2023.
        </p>
        <p>Questions about this policy or your information: {mail}.</p>
      </Section>

      <Section title="What we collect">
        <List
          items={[
            <><b>Contact details:</b> your WhatsApp phone number and WhatsApp profile name, and your email address if you give it to us.</>,
            <><b>Identity details:</b> your name, date of birth, gender and Bank Verification Number (BVN), which you enter in our WhatsApp registration form.</>,
            <><b>Selfie:</b> a photo of your face, which you take on Dojah&apos;s secure verification page, not inside WhatsApp. We receive the result of the check and the details needed to confirm it.</>,
            <><b>Identity document:</b> if you were verified before we moved to Dojah, the ID you gave Smile ID, our earlier provider, for example your NIN or passport.</>,
            <><b>Transaction details:</b> the orders you place, amounts, rates, wallet addresses and the bank account details you give us for payouts.</>,
            <><b>Messages:</b> what you send to our WhatsApp assistant and to our support team, including photos or files you send to support.</>,
            <><b>Referral details:</b> who invited you, who you invite, and the bank details you give to withdraw referral earnings.</>,
            <><b>Website visits:</b> we count visits and link clicks. We do not record what you type and we do not use advertising cookies.</>,
          ]}
        />
      </Section>

      <Section title="How we use your BVN and NIN">
        <List
          items={[
            "To verify that you are who you say you are before you can buy or sell.",
            "Your BVN is checked through Dojah against the official BVN record to confirm that your name, date of birth and gender match.",
            "Your selfie is compared by Dojah with the photo on your BVN record to confirm it is you.",
            "To meet our legal obligations, including anti-money-laundering and fraud-prevention checks.",
          ]}
        />
        <p>We never sell your BVN, NIN or any other personal information, and we never use them for marketing.</p>
      </Section>

      <Section title="How we use your other information">
        <List
          items={[
            "To create and run your account and process your orders.",
            "To pay you, for example sale proceeds and referral earnings.",
            "To answer you in WhatsApp and help you through our support team.",
            "To prevent fraud and keep Ponte secure.",
            "To send you messages about your account, verification and orders.",
          ]}
        />
        <p>
          Our legal bases are: performing our contract with you, complying with the law, our legitimate interest in
          keeping Ponte safe and working well, and your consent where we ask for it.
        </p>
      </Section>

      <Section title="Who we share it with">
        <p>We share personal information only with providers that help us run Ponte, and only what each one needs:</p>
        <List
          items={[
            <><b>Dojah</b>, for identity and BVN verification. Smile ID did these checks before.</>,
            <><b>Quidax</b>, a licensed digital asset operator, for buying and selling, and its banking and payment partners for naira payments.</>,
            <><b>Meta (WhatsApp)</b>, which carries our messages with you.</>,
            <><b>OpenAI</b>, whose AI helps our assistant understand and answer your chat messages. The BVN you enter in the registration form is not sent to it. Please don&apos;t type your BVN, PIN or other sensitive numbers into the chat.</>,
            <><b>Cloud hosting providers</b> that run our servers and database.</>,
            <><b>Authorities</b>, such as regulators or law enforcement, when the law requires it.</>,
          ]}
        />
        <p>
          Some of these providers process information outside Nigeria. When that happens we rely on the safeguards
          allowed under the Nigeria Data Protection Act, such as the provider&apos;s contractual data protection commitments.
        </p>
      </Section>

      <Section title="How we protect it">
        <List
          items={[
            "Information is sent over encrypted connections.",
            "Only authorised Ponte staff can see customer records. They sign in with a password and two-factor authentication, and staff actions are logged.",
            "Staff tools cannot change your orders, payouts or rates.",
          ]}
        />
      </Section>

      <Section title="How long we keep it">
        <p>
          We keep your information while you have a Ponte account. If you close your account, we stop using it for
          anything other than our legal obligations. Records of your identity checks and transactions are kept for
          as long as Nigerian law requires, including anti-money-laundering record-keeping rules, and are then deleted.
        </p>
      </Section>

      <Section title="Your rights">
        <p>Under the Nigeria Data Protection Act you can:</p>
        <List
          items={[
            "ask for a copy of the personal information we hold about you;",
            "ask us to correct information that is wrong;",
            "ask us to delete your information, where the law does not require us to keep it;",
            "object to, or ask us to restrict, how we use it;",
            "withdraw consent you have given us;",
            "ask for your information in a portable format;",
            "complain to the Nigeria Data Protection Commission.",
          ]}
        />
        <p>To use any of these rights, or to close your account, email {mail}. We reply within 30 days.</p>
      </Section>

      <Section title="Children">
        <p>Ponte is only for people aged 18 and over. We do not knowingly collect information from children.</p>
      </Section>

      <Section title="Changes to this policy">
        <p>
          We may update this policy. We will post the new version here with a new date, and tell you in WhatsApp if
          the change is significant.
        </p>
      </Section>
    </LegalPage>
  );
}
