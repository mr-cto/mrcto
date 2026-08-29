"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function HomeClient() {
  return (
    <main className="flex flex-col items-center min-h-screen text-white">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center min-h-[85vh] px-6 max-w-4xl mx-auto text-center space-y-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-sm md:text-base uppercase tracking-widest text-gray-400 font-semibold"
        >
          Mr. CTO — mrcto.ai
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl md:text-5xl font-bold leading-tight"
        >
          My 6 AI executives ran my company for 8 months. It died.
          <br className="hidden md:block" /> Nobody noticed for 3.5 months.
          <span className="block mt-4 text-accent" style={{ color: "#a78bfa" }}>
            Now accountability is the product.
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-2xl text-gray-300"
        >
          The accountability-priced AI operations practice. Your product —
          shipped, operated, and answered for by a named human.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link href="/rescue" passHref>
            <Button size="lg" className="bg-red-500 hover:bg-red-700 text-white font-bold">
              Rescue my broken app
            </Button>
          </Link>
          <Link href="/diligence" passHref>
            <Button size="lg" variant="outline" className="font-bold">
              Inspect a deal before I sign
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Offers */}
      <section className="w-full max-w-5xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-3xl bg-black/30 backdrop-blur-lg border border-white/10 shadow-2xl p-8 md:p-10 flex flex-col"
        >
          <div className="text-xs font-bold uppercase tracking-wide text-gray-300 mb-2">
            Offer 1 — Rescue
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-red-400 mb-4">
            Your AI-built app, actually finished.
          </h2>
          <p className="text-gray-200 leading-relaxed mb-6">
            For founders with an AI-built or vibe-coded app that&apos;s broken,
            fragile, or never actually shipped — and real money or a real
            deadline attached. A 7-stage pipeline: audit → credential cleanup →
            harden → deploy → funnel check → dead-man&apos;s-switch monitoring →
            handoff with 30 days of support. Delivered in ≤2 weeks. No hourly
            meter.
          </p>
          <div className="text-2xl font-bold text-white mb-6">
            $2,500–$7,500 <span className="text-base font-medium text-gray-400">fixed fee</span>
          </div>
          <Link href="/rescue" passHref className="mt-auto">
            <Button className="bg-red-500 hover:bg-red-700 text-white font-bold w-full">
              See the Rescue pipeline
            </Button>
          </Link>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="rounded-3xl bg-black/30 backdrop-blur-lg border border-white/10 shadow-2xl p-8 md:p-10 flex flex-col"
        >
          <div className="text-xs font-bold uppercase tracking-wide text-gray-300 mb-2">
            Offer 2 — Diligence
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-indigo-300 mb-4">
            Know what you&apos;re buying before you sign the LOI.
          </h2>
          <p className="text-gray-200 leading-relaxed mb-6">
            For micro-SaaS buyers. A 72-hour technical inspection: codebase
            health, infrastructure, and a truth-check of the seller&apos;s MRR
            and churn claims against their actual Stripe data — not dashboard
            screenshots. Paid by you, the buyer, so the report has no reason to
            like the deal. Backed by a 60-day miss-refund guarantee.
          </p>
          <div className="text-2xl font-bold text-white mb-6">
            $1,500 <span className="text-base font-medium text-gray-400">flat</span>
          </div>
          <Link href="/diligence" passHref className="mt-auto">
            <Button className="bg-indigo-400 hover:bg-indigo-600 text-gray-900 font-bold w-full">
              See what the inspection covers
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Receipts */}
      <section className="w-full max-w-4xl mx-auto px-6 py-20 text-center space-y-6">
        <motion.h2
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl md:text-5xl font-bold"
        >
          Watch the receipts.
        </motion.h2>
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-300 leading-relaxed"
        >
          Every week I publish the portfolio&apos;s numbers, unedited: what went
          in, what came out, and a kill-or-scale verdict per product. If
          I&apos;m going to claim AI can operate software businesses, the
          receipts should be public. The weekly P&amp;L drops here — first one
          this week.
        </motion.p>
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-sm text-gray-400"
        >
          Also in the works: <span className="text-gray-200 font-semibold">Operate</span> — $499/mo
          ongoing operations, waitlist only, hard-capped — and the{" "}
          <span className="text-gray-200 font-semibold">$299 Doctrine pack</span>, the full
          operating system as skills plus the post-mortem, coming soon.{" "}
          <Link href="/pricing" className="underline hover:text-white transition-colors">
            All four on the pricing page.
          </Link>
        </motion.p>
      </section>

      {/* Final CTA */}
      <section className="w-full max-w-3xl mx-auto px-6 pb-24 text-center space-y-6">
        <motion.h2
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-2xl md:text-3xl font-bold"
        >
          Send the repo or the listing.
        </motion.h2>
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-gray-300"
        >
          A repo link or listing URL gets you a scoped answer within 48 hours —
          fixed fee, no meter.
        </motion.p>
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        >
          <Link href="/book" passHref>
            <Button size="lg" variant="outline" className="font-bold">
              Get a scoped answer in 48 hours
            </Button>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
