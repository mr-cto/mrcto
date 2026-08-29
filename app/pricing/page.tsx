import type { Metadata } from "next";
import PricingClient from "./PricingClient";

export const metadata: Metadata = {
  title: "Pricing | Rescue, Diligence, Operate & Doctrine",
  description:
    "Accountability-priced, fixed-fee offers: Rescue ($2,500–$7,500), 72-hour Diligence ($1,500 flat), Operate ($499/mo, waitlist), and the $299 Doctrine pack. No hourly meter.",
};

export default function PricingPage() {
  return <PricingClient />;
}
