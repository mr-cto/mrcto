import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Home | Turn Any Idea Into a Functional Business",
  description:
    "Prototype → Product → Handoff — fast, rigorous, documented. $20k Sprint, transparent pricing, book a paid strategy call.",
};

export default function Home() {
  return <HomeClient />;
}
