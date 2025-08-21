import "./globals.css";
import { Button } from "@/components/ui/button";
import {
  Sun,
  Moon,
  Home,
  Workflow,
  DollarSign,
  CheckCircle,
  User,
  CalendarCheck,
} from "lucide-react";
import React from "react";

export const metadata = {
  title: "Brand",
  description: "Next.js App Router Scaffold",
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
          <div className="text-2xl font-bold tracking-tight">Brand</div>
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
            <Button variant="default" className="ml-2">
              Get Started
            </Button>
          </div>
        </header>
        <main className="flex-1 flex flex-col w-full min-h-screen space-y-0">
          {children}
        </main>
        <footer className="px-8 py-4 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 flex flex-col md:flex-row justify-between items-center gap-2">
          <span>
            &copy; {new Date().getFullYear()} Brand. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <a
              href="mailto:contact@brand.com"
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
              Email
            </a>
            <a
              href="https://twitter.com/brand"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors flex items-center gap-1"
              aria-label="Twitter"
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
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0012 7.5v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
              Twitter
            </a>
            <a
              href="https://github.com/brand"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors flex items-center gap-1"
              aria-label="GitHub"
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
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.93 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.8c.85.004 1.71.115 2.51.337 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.83-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
              </svg>
              GitHub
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
