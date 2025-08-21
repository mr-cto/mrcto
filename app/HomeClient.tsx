"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HomeClient() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-background space-y-20">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-4xl md:text-6xl font-bold text-center mb-8"
      >
        Launch, scale, and hand off your next big idea—fast.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        className="text-lg md:text-2xl text-muted-foreground text-center mb-6"
      >
        From prototype to production, we build, document, and transfer ownership
        so you can focus on growth.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
        className="mb-10"
      >
        <div className="text-base md:text-lg text-center font-medium">
          $20k Prototype Sprint (1 week). $500/hr Build. $1,000/hr Cleanup or
          Support.
          <br />
          Transparent pricing. No surprises. Results guaranteed.
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
        className="mb-10"
      >
        <Link href="/book" passHref>
          <Button size="lg" variant="outline">
            Book a Paid Strategy Call
            <span className="ml-2 text-xs font-semibold text-accent">
              Get expert advice, no obligation
            </span>
          </Button>
        </Link>
      </motion.div>
    </main>
  );
}
