"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const stages = [
  {
    name: "Audit",
    detail:
      "Full audit — code, infra, security, cost. You get the written report regardless of whether we go further.",
  },
  {
    name: "Credential cleanup",
    detail:
      "Credential & blast-radius cleanup. Exposed keys are found in most engagements.",
  },
  {
    name: "Harden",
    detail:
      "Fix the breakage, add real error handling, and test the money path end-to-end.",
  },
  {
    name: "Deploy",
    detail: "Clean production deploy — domains, SSL, and a rollback path.",
  },
  {
    name: "Funnel check",
    detail:
      "Signup → payment → delivery actually works, with attribution so you know where customers come from.",
  },
  {
    name: "Instrument",
    detail:
      "Dead-man's-switch monitoring — if it dies silently, I get paged, then you.",
  },
  {
    name: "Handoff",
    detail: "Written runbook + 30 days of included support.",
  },
];

const tiers = [
  {
    price: "$2,500",
    scope: "Single app, standard stack",
  },
  {
    price: "$5,000",
    scope: "Payments + auth + data migration",
  },
  {
    price: "$7,500",
    scope: "Multi-service or partial rebuild",
  },
];

export default function RescueClient() {
  return (
    <main className="flex flex-col items-center min-h-screen text-white px-6">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center pt-24 pb-16 max-w-3xl mx-auto text-center space-y-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-sm uppercase tracking-widest text-red-400 font-bold"
        >
          Rescue — $2,500–$7,500 fixed fee
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-bold leading-tight"
        >
          This failure mode has a name — the app &ldquo;exists&rdquo; but was
          never operated.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-300"
        >
          For founders and teams with an AI-built or vibe-coded app that&apos;s
          broken, fragile, or never actually finished — and real money or a
          real deadline attached. Fixed fee, ≤2 weeks, no hourly meter. You get
          a working, monitored product and a named human who answers for it.
        </motion.p>
      </section>

      {/* Pipeline */}
      <section className="w-full max-w-3xl mx-auto py-12">
        <motion.h2
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl md:text-4xl font-black text-red-400 mb-8 text-center"
        >
          The 7-stage pipeline
        </motion.h2>
        <ol className="space-y-4">
          {stages.map((stage, i) => (
            <motion.li
              key={stage.name}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
              className="rounded-xl bg-black/30 backdrop-blur-lg border border-white/10 border-l-8 border-l-red-400 shadow-2xl p-5 flex gap-4 items-start"
            >
              <span className="text-2xl font-black text-red-400 leading-none mt-1">
                {i + 1}
              </span>
              <div>
                <div className="font-bold text-white">{stage.name}</div>
                <div className="text-gray-300 text-sm leading-relaxed">
                  {stage.detail}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* Pricing */}
      <section className="w-full max-w-4xl mx-auto py-12">
        <motion.h2
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl md:text-4xl font-black text-white mb-8 text-center"
        >
          Pricing
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.price}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="rounded-2xl bg-black/30 backdrop-blur-lg border border-white/10 shadow-2xl p-6 text-center"
            >
              <div className="text-3xl font-black text-red-400 mb-2">
                {tier.price}
              </div>
              <div className="text-gray-200">{tier.scope}</div>
            </motion.div>
          ))}
        </div>
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-center text-gray-400 text-sm mt-6"
        >
          Stack gate: Next.js / Vercel / Stripe-compatible. Anything else:
          audit-only or referral.
        </motion.p>
      </section>

      {/* Terms */}
      <section className="w-full max-w-3xl mx-auto py-12">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-3xl bg-black/30 backdrop-blur-lg border border-white/10 shadow-2xl p-8 space-y-4"
        >
          <h2 className="text-2xl font-bold text-white">Terms, plainly</h2>
          <ul className="space-y-2 text-gray-200 leading-relaxed list-disc list-inside">
            <li>50% to start, 50% on delivery.</li>
            <li>Liability capped at fees.</li>
            <li>
              Read-mostly access; any irreversible action needs your written OK.
            </li>
            <li>The audit report is yours either way.</li>
          </ul>
          <p className="text-gray-400 text-sm leading-relaxed">
            Why the monitoring stage is a religion for me: I ran a 6-agent AI
            company that died silently and nobody noticed for 3.5 months. Every
            safeguard I&apos;d built lived inside the thing that failed. The
            monitoring I instrument for you lives outside the thing being
            monitored.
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
          Send me the repo. You&apos;ll know your tier within 48 hours.
        </motion.h2>
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <Link href="/book" passHref>
            <Button
              size="lg"
              className="bg-red-500 hover:bg-red-700 text-white font-bold"
            >
              Start a Rescue scoping request
            </Button>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
