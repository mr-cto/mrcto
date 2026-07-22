import type { Metadata } from "next";
import DiligenceClient from "./DiligenceClient";

export const metadata: Metadata = {
  title: "Diligence | 72-Hour Pre-LOI Inspection for Micro-SaaS Buyers",
  description:
    "Buyer-paid technical due diligence for micro-SaaS acquisitions. Codebase, infrastructure, and a truth-check of seller MRR and churn claims against raw Stripe data. $1,500 flat, 72 hours, 60-day miss-refund guarantee.",
};

export default function DiligencePage() {
  return <DiligenceClient />;
}
