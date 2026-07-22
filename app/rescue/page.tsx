import type { Metadata } from "next";
import RescueClient from "./RescueClient";

export const metadata: Metadata = {
  title: "Rescue | Fixed-Fee Recovery for Broken AI-Built Apps",
  description:
    "Your AI-built or vibe-coded app, actually finished. 7-stage pipeline: audit, credential cleanup, harden, deploy, funnel check, dead-man's-switch monitoring, handoff + 30 days support. $2,500–$7,500 fixed fee, ≤2 weeks.",
};

export default function RescuePage() {
  return <RescueClient />;
}
