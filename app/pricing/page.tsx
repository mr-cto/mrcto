import type { Metadata } from "next";
import PricingClient from "./PricingClient";

export const metadata: Metadata = {
  title: "Pricing | Transparent, Fixed & Hourly Rates",
  description:
    "Clear pricing for prototype sprints, custom builds, cleanup, and post-handoff support. Book a paid strategy call.",
};

export default function PricingPage() {
  return <PricingClient />;
}
