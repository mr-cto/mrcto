import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import PricingClient from "./pricing/PricingClient";

export const metadata: Metadata = {
  title: "Home & Pricing | Turn Any Idea Into a Functional Business",
  description:
    "Prototype → Product → Handoff — fast, rigorous, documented. $20k Sprint, transparent pricing, cleanup, and support.",
};

export default function CombinedPage() {
  return (
    <main>
      <HomeClient />
      <PricingClient />
    </main>
  );
}
