"use client";

import FeatureLayout from "@/components/FeatureLayout";

import type { FeatureItem } from "@/components/FeatureCard";
const pricing: FeatureItem[] = [
  {
    title: "Rescue — $2,500–$7,500 fixed fee",
    headline: "Your Broken AI-Built App, Actually Finished",
    description:
      "The app “exists” but was never operated. I run a fixed-fee 7-stage rescue: audit → credential cleanup → harden → deploy → funnel check → dead-man’s-switch monitoring → handoff with 30 days of support. Delivered in ≤2 weeks, no hourly meter. $2,500 single app / $5,000 payments + auth + data migration / $7,500 multi-service or partial rebuild. 50% to start, 50% on delivery. Stack gate: Next.js / Vercel / Stripe-compatible.",
    highlights: [
      "7-stage hardening pipeline, ≤2 weeks",
      "Dead-man’s-switch monitoring included",
      "Written runbook + 30 days support",
    ],
    buttonText: "See the Rescue Pipeline",
    buttonHref: "/rescue",
    variant: "cleanup",
    size: "sm",
    colSpan: 6,
  },
  {
    title: "Diligence — $1,500 flat",
    headline: "Know What You’re Buying Before the LOI",
    description:
      "A 72-hour technical inspection for micro-SaaS buyers ($10k–$500k deals): codebase health, infrastructure, and a truth-check of the seller’s MRR and churn claims against their actual Stripe data — not dashboard screenshots. Paid by you, the buyer, so the report has no stake in the deal closing. If I miss a material technical defect you discover within 60 days of close: full refund.",
    highlights: [
      "72-hour turnaround from access",
      "Revenue verified against raw Stripe data",
      "60-day miss-refund guarantee",
    ],
    buttonText: "See What’s Inspected",
    buttonHref: "/diligence",
    variant: "custom",
    size: "sm",
    colSpan: 6,
  },
  {
    title: "Operate — $499/mo (waitlist)",
    headline: "A Named Human Operating Your Product",
    description:
      "Ongoing operations for products that have already been rescued or verified: monitoring, incident response, and a human who answers for uptime. Hard-capped seats so every product gets watched — waitlist only for now.",
    highlights: [
      "Monitoring that lives outside your app",
      "Hard-capped — limited seats",
      "Waitlist open now",
    ],
    buttonText: "Join the Operate Waitlist",
    buttonHref: "/book",
    variant: "prototype",
    size: "sm",
    colSpan: 6,
  },
  {
    title: "Doctrine Pack — $299 (coming soon)",
    headline: "The Whole Operating System, as Skills",
    description:
      "For builders who want the machine, not the service: the operating doctrine as skills — loop closure, ledger-first state, kill criteria — plus the ledger schema and the full post-mortem of the 6-agent AI company that died silently. Runs on stock Claude Code. No runtime, no platform, no subscription. Ships this month.",
    highlights: [
      "Skills + ledger schema + kill criteria",
      "Includes the full post-mortem",
      "No runtime, no subscription",
    ],
    buttonText: "Get Notified at Launch",
    buttonHref: "/book",
    variant: "handoff",
    size: "sm",
    colSpan: 6,
  },
];

export default function PricingClient() {
  return (
    <main className="flex flex-col items-center min-h-screen bg-gradient-to-br from-[#232526] via-[#0f2027] to-[#2c5364]">
      <div className="w-full h-full mb-0">
        <FeatureLayout sections={pricing} layout="horizontal" gap="0" />
      </div>
    </main>
  );
}
