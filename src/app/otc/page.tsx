import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/site/ComingSoonPage";

export const metadata: Metadata = {
  title: "OTC Trading: coming soon",
  description: "Large-volume OTC trades on Ponte is coming soon. Use the WhatsApp Ramp today.",
  alternates: { canonical: "/otc" },
};

export default function Page() {
  return <ComingSoonPage product="OTC Trading" />;
}
