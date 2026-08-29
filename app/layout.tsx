import "./globals.css";
import { Button } from "@/components/ui/button";
import {
  Sun,
  Moon,
  Home,
  Wrench,
  FileSearch,
  CalendarCheck,
} from "lucide-react";
import React from "react";

export const metadata = {
  title: {
    default: "Mr. CTO | Accountability-Priced AI Operations",
    template: "%s | Mr. CTO",
  },
  description:
    "The accountability-priced AI operations practice. Your product — shipped, operated, and answered for by a named human.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col font-geist bg-gradient-to-br from-[#232526] via-[#0f2027] to-[#2c5364] text-black dark:text-white transition-colors duration-200">
        <header className="sticky top-0 z-50 flex items-center justify-between px-8 py-6 border-b border-gray-200 dark:border-gray-800 shadow-sm bg-white/80 dark:bg-black/80 backdrop-blur-lg rounded-b-xl">
          <a href="/" className="text-2xl font-bold tracking-tight">
            Mr. CTO
          </a>
          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-8">
              <li>
                <a
                  href="/"
                  className="font-medium text-base focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none px-2 py-1 rounded transition-colors hover:text-accent flex items-center gap-2"
                >
                  <Home size={18} aria-hidden="true" />
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/rescue"
                  className="font-medium text-base focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none px-2 py-1 rounded transition-colors hover:text-accent flex items-center gap-2"
                >
                  <Wrench size={18} aria-hidden="true" />
                  Rescue
                </a>
              </li>
              <li>
                <a
                  href="/diligence"
                  className="font-medium text-base focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none px-2 py-1 rounded transition-colors hover:text-accent flex items-center gap-2"
                >
                  <FileSearch size={18} aria-hidden="true" />
                  Diligence
                </a>
              </li>
              <li>
                <a
                  href="/pricing"
                  className="font-medium text-base focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none px-2 py-1 rounded transition-colors hover:text-primary"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="/book"
                  className="font-medium text-base focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none px-2 py-1 rounded transition-colors hover:text-accent flex items-center gap-2"
                >
                  <CalendarCheck size={18} aria-hidden="true" />
                  Book
                </a>
              </li>
            </ul>
          </nav>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              className="hidden dark:inline-flex"
              aria-label="Light Mode"
            >
              <Sun size={18} />
            </Button>
            <Button
              variant="outline"
              className="inline-flex dark:hidden"
              aria-label="Dark Mode"
            >
              <Moon size={18} />
            </Button>
            <a href="/book">
              <Button variant="default" className="ml-2">
                Get Scoped in 48h
              </Button>
            </a>
          </div>
        </header>
        <main className="flex-1 flex flex-col w-full min-h-screen space-y-0">
          {children}
        </main>
        <footer className="px-8 py-4 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 flex flex-col md:flex-row justify-between items-center gap-2">
          <span>
            &copy; {new Date().getFullYear()} Mr. CTO — the
            accountability-priced AI operations practice.
          </span>
          <div className="flex items-center gap-4">
            <a
              href="/rescue"
              className="hover:text-accent transition-colors"
            >
              Rescue
            </a>
            <a
              href="/diligence"
              className="hover:text-accent transition-colors"
            >
              Diligence
            </a>
            <a
              href="/pricing"
              className="hover:text-accent transition-colors"
            >
              Pricing
            </a>
            <a
              href="/book"
              className="hover:text-accent transition-colors"
            >
              Book
            </a>
            <a
              href="/privacy"
              className="hover:text-accent transition-colors"
            >
              Privacy
            </a>
            <a
              href="mailto:t@mrcto.ai"
              className="hover:text-accent transition-colors flex items-center gap-1"
              aria-label="Email"
            >
              <svg
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <polyline points="3 7 12 13 21 7" />
              </svg>
              t@mrcto.ai
            </a>
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Deployed on Vercel
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
