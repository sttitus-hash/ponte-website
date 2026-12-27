import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { CopyCode } from "@/components/site/CopyCode";
import { isPlaceholder, links } from "@/lib/site";

/** Where app invite links land. On a phone with the app, the link opens the app and this page is not seen. */
const CODE = /^[A-Za-z0-9]{5,8}$/;

export const metadata: Metadata = {
  title: "You're invited to Ponte",
  description: "A friend has invited you to Ponte.",
  robots: { index: false, follow: false },
};

/** The static preview build needs at least one example page. */
export const generateStaticParams = () => (process.env.STATIC_EXPORT === "1" ? [{ code: "EXAMPLE" }] : []);

export default async function InvitePage({ params }: { params: Promise<{ code: string }> }) {
  const { code: raw } = await params;
  if (!CODE.test(raw)) notFound();
  const code = raw.toUpperCase();
  const stores = [
    ["Get it on Google Play", links.googlePlay],
    ["Download on the App Store", links.appStore],
  ].filter(([, href]) => !isPlaceholder(href));

  return (
    <section className="mx-auto flex min-h-[86vh] w-full max-w-[560px] flex-col items-start justify-center px-5 pb-24 pt-[140px] text-cream">
      <h1 className="text-h3 text-white lg:text-h2">You&apos;re invited to Ponte.</h1>
      <p className="mt-6 text-[17px] leading-[1.6] text-cream/80">
        {stores.length ? "Buy and sell USDT with verified people. Use this code when you create your account." : "A friend has invited you. Keep this code. You will need it when you create your account in the app."}
      </p>
      <CopyCode code={code} />
      {stores.length ? (
        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
          {stores.map(([label, href]) => (
            <Button key={label} href={href}>
              {label}
            </Button>
          ))}
        </div>
      ) : (
        <>
          <p className="mt-8 max-w-[440px] text-[16px] leading-[1.6] text-cream/80">The new Ponte app is coming soon. You can buy and sell on WhatsApp today.</p>
          <div className="mt-6">
            <Button href={links.whatsappChampionship}>Start on WhatsApp</Button>
          </div>
        </>
      )}
      <p className="mt-8 text-[15px] text-grey">
        Already have the app?{" "}
        <a className="text-lime underline underline-offset-4" href={`ponte://i/${code}`}>
          Open Ponte
        </a>
      </p>
    </section>
  );
}
