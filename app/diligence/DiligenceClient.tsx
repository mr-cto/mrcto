"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const covers = [
  {
    name: "Codebase health",
    detail:
      "What was actually built, how fragile it is, and what it would cost to operate or fix after you own it.",
  },
  {
    name: "Infrastructure",
    detail:
      "Hosting, credentials, third-party dependencies, and every single point of failure the listing doesn't mention.",
  },
  {
    name: "Revenue truth-check",
    detail:
      "The seller's MRR and churn claims verified against their actual Stripe data — raw events, not dashboard screenshots.",
  },
  {
    name: "Written report",
    detail:
      "A standard-template report you can take into negotiation — or walk away with.",
  },
];

export default function DiligenceClient() {
  return (
    <main className="flex flex-col items-center min-h-screen text-white px-6">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center pt-24 pb-16 max-w-3xl mx-auto text-center space-y-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-sm uppercase tracking-widest text-indigo-300 font-bold"
        >
          Diligence — $1,500 flat
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-bold leading-tight"
        >
          A 72-hour technical inspection before you sign the LOI.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-300"
        >
          For buyers of micro-SaaS — Acquire.com, Flippa, or a private deal,
          $10k–$500k. You pay for the inspection, not the seller, so the report
          has no reason to like the deal. I have no stake in it closing.
        </motion.p>
      </section>

      {/* What's inspected */}
      <section className="w-full max-w-3xl mx-auto py-12">
        <motion.h2
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl md:text-4xl font-black text-indigo-300 mb-8 text-center"
        >
          What the 72 hours cover
        </motion.h2>
        <div className="space-y-4">
          {covers.map((item, i) => (
            <motion.div
              key={item.name}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
              className="rounded-xl bg-black/30 backdrop-blur-lg border border-white/10 border-l-8 border-l-indigo-400 shadow-2xl p-5"
            >
              <div className="font-bold text-white">{item.name}</div>
              <div className="text-gray-300 text-sm leading-relaxed">
                {item.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why it matters */}
      <section className="w-full max-w-3xl mx-auto py-12">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-3xl bg-black/30 backdrop-blur-lg border border-white/10 shadow-2xl p-8 space-y-4"
        >
          <h2 className="text-2xl font-bold text-white">
            Why raw Stripe data, not screenshots
          </h2>
          <p className="text-gray-200 leading-relaxed">
            Dashboards summarize; events don&apos;t lie. A recent style of
            finding: a listing claims 4% churn, while the Stripe events show
            11% — masked by a pre-listing annual-plan push. That&apos;s the
            difference between a fair price and an expensive lesson, and
            it&apos;s exactly what a 72-hour inspection is for.
          </p>
          <h2 className="text-2xl font-bold text-white pt-2">
            The guarantee
          </h2>
          <p className="text-gray-200 leading-relaxed">
            If I miss a material technical defect that you discover within 60
            days of close, you get a full refund. $1,500 flat, paid by the
            buyer, delivered in 72 hours from access.
          </p>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="w-full max-w-3xl mx-auto py-16 text-center space-y-6">
        <motion.h2
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-2xl md:text-3xl font-bold"
        >
          Eyeing a deal? Send the listing.
        </motion.h2>
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-gray-300"
        >
          A listing URL gets you a scoped answer within 48 hours — and a sample
          report on request.
        </motion.p>
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        >
          <Link href="/book" passHref>
            <Button
              size="lg"
              className="bg-indigo-400 hover:bg-indigo-600 text-gray-900 font-bold"
            >
              Start a Diligence request
            </Button>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
