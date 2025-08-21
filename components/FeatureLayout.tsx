import React from "react";
import FeatureCard from "./FeatureCard";

type FeatureLayoutProps = {
  sections: React.ComponentProps<typeof FeatureCard>[];
  layout?: "vertical" | "horizontal";
  gap?: string;
};

export default function FeatureLayout({
  sections,
  layout = "vertical",
  gap = "8",
}: FeatureLayoutProps) {
  return (
    <div
      className={`grid w-full items-stretch justify-center h-full gap-${gap} ${
        layout === "vertical" ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
      }`}
      style={{ minHeight: "1px" }}
    >
      {sections.map((props, idx) => {
        const colSpan = props.colSpan ?? (layout === "vertical" ? 1 : 4);
        return (
          <FeatureCard
            key={idx}
            {...props}
            className={`h-full col-span-${colSpan}`}
            layout={layout}
          />
        );
      })}
    </div>
  );
}
