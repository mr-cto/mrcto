"use client";

import FeatureLayout from "@/components/FeatureLayout";

import type { FeatureItem } from "@/components/FeatureCard";
const pricing: FeatureItem[] = [
  {
    title: "Prototype Sprint — $20,000",
    headline: "Launch Your Vision in One Week",
    description:
      "You have a vision, but you need it real—fast. Our Prototype Sprint is a pressure cooker for ideas: one week, full focus, and a working MVP you can show the world. No fluff, no delays, just momentum. Ready to see your dream take shape?",
    highlights: [
      "Functional MVP delivered fast",
      "Clear documentation included",
      "Fixed price, no surprises",
    ],
    buttonText: "Start My Sprint",
    variant: "prototype",
    size: "sm",
    colSpan: 6,
  },
  {
    title: "Custom Build — $500/hr",
    headline: "Build Without Limits",
    description:
      "Your ambitions don’t fit in a box. Custom Build is for the bold—tailored features, integrations, and architecture that scale with you. Pay as you go, grow as you need. Let’s build something nobody’s ever seen before.",
    highlights: [
      "Tailored features & integrations",
      "Scalable architecture",
      "Pay as you go",
    ],
    buttonText: "Build With Us",
    variant: "custom",
    size: "sm",
    colSpan: 6,
  },
  {
    title: "Cleanup — $1,000/hr",
    headline: "Is Your Project on Life Support?",
    description:
      "You’re staring at a project that’s gone off the rails. Deadlines missed. Code that nobody wants to touch. You’re not alone. We specialize in reviving what others have abandoned—restoring hope, stability, and pride. Let’s bring your vision back from the brink.",
    highlights: [
      "Rescue broken codebases",
      "Refactor failed projects",
      "Restore stability",
    ],
    buttonText: "SOS: Revive My Project",
    variant: "cleanup",
    size: "sm",
    colSpan: 6,
  },
  {
    title: "Post-Handoff Support — $1,000/hr",
    headline: "Your Journey After Launch",
    description:
      "The launch isn’t the finish line—it’s the starting gun. When the world gets messy, we’re the team in your corner. From onboarding new hires to fighting fires at midnight, we’re your safety net and your growth partner. Your story deserves a second chapter.",
    highlights: [
      "Ongoing help after launch",
      "Team enablement & onboarding",
      "Priority troubleshooting",
    ],
    buttonText: "Get Help Now",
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
