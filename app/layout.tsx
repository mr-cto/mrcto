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
        <main className="flex-1 flex flex-col w-full min-h-screen space-y-0">
          {children}
        </main>
      </body>
    </html>
  );
}
