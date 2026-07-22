import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Mr. CTO | Accountability-Priced AI Operations",
  description:
    "The accountability-priced AI operations practice. Fixed-fee Rescue for broken AI-built apps ($2,500–$7,500) and 72-hour buyer-paid Diligence for micro-SaaS acquisitions ($1,500). Answered for by a named human.",
};

export default function Home() {
  return <HomeClient />;
}
