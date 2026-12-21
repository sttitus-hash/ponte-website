import { Button } from "@/components/ui/Button";
import { BlackHole } from "@/components/ui/BlackHole";
import { Whatsapp } from "@/components/ui/icons";
import { asset } from "@/lib/asset";
import { links } from "@/lib/site";

/**
 * Holding page for products that are not open on the web yet (P2P, OTC). Same black-hole
 * stage as the 404, with the live WhatsApp Ramp and the Telegram portal as next steps.
 */
export function ComingSoonPage({ product }: { product: string }) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-5 text-center text-white lg:mb-[32vh]">
      <div aria-hidden="true" className="absolute inset-0">
        <BlackHole />
      </div>
      <div className="pointer-events-none relative flex flex-col items-center [&_a]:pointer-events-auto">
        <p className="text-mono-12 text-lime">{product}</p>
        <h1 className="text-h3 mt-6 max-w-[440px] lg:text-h2 lg:max-w-[560px]">
          Coming <span className="text-lime">soon.</span>
        </h1>
        <p className="mt-6 max-w-[420px] text-[16px] leading-[1.6] text-cream/80">
          {product} is moving to Ponte. Buy and sell USDT and USDC on WhatsApp today, and follow the official
          Telegram channel for launch news.
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Button href={links.whatsapp} variant="ink" circleIcon={<Whatsapp className="size-[18px]" />}>
            Start on WhatsApp
          </Button>
          <Button href={links.telegram}>Join Telegram</Button>
        </div>
        <a href={asset("/")} className="mt-8 text-mono-12 text-grey underline-offset-4 hover:text-cream hover:underline">
          Back to home
        </a>
      </div>
    </section>
  );
}
