import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/site/ComingSoonPage";

export const metadata: Metadata = {
  title: "P2P Trading: coming soon",
  description: "Peer-to-peer trading with escrow on Ponte is coming soon. Use the WhatsApp Ramp today.",
  alternates: { canonical: "/p2p" },
};

export default function Page() {
  return <ComingSoonPage product="P2P Trading" />;
}
