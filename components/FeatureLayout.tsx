import React from "react";
import FeatureCard from "./FeatureCard";

type FeatureLayoutProps = {
  sections: React.ComponentProps<typeof FeatureCard>[];
  layout?: "vertical" | "horizontal";
  gap?: string;
  openVoiceModal?: () => void;
};

export default function FeatureLayout({
  sections,
  layout = "vertical",
  gap = "8",
  openVoiceModal,
}: FeatureLayoutProps) {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-12 w-full items-stretch justify-center h-full gap-${gap}`}
      style={{ minHeight: "1px" }}
    >
      {sections.map((props, idx) => {
        let colSpanClass;
        switch (props.colSpan) {
          case 6:
            colSpanClass = "md:col-span-6";
            break;
          case 12:
            colSpanClass = "md:col-span-12";
            break;
          default:
            colSpanClass = "md:col-span-4";
        }
        return (
          <FeatureCard
            key={idx}
            {...props}
            className={`h-full col-span-12 ${colSpanClass}`}
            layout={layout}
            openVoiceModal={openVoiceModal}
          />
        );
      })}
    </div>
  );
}
