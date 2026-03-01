"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

const taglines = [
  "The last expert you’ll ever need.",
  "You’ve tried the rest—now work with the best.",
  "Where teams hit walls, I build breakthroughs.",
  "Your search ends here. Solutions start now.",
  "Serious about results? You’re in the right place.",
];

export default function HomeClient() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % taglines.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-background px-4 md:px-8 py-12">
      <motion.h1
        key={taglines[index]}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="text-4xl md:text-6xl font-bold text-center mb-8"
      >
        {taglines[index]}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        className="text-lg md:text-2xl text-muted-foreground text-center mb-6"
      >
        From solo founders to Fortune 50 companies and the world's governments,
        I've delivered transformation at every scale where others simply failed.
      </motion.p>
    </main>
  );
}
