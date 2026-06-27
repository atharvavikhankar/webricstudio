import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionHeadingProps {
  title: ReactNode;
  subtitle?: ReactNode;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  subtitle,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
      <h2
        className="text-3xl md:text-4xl font-bold text-[#111827] leading-tight tracking-tight"
        style={{ letterSpacing: "-0.02em" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base md:text-lg text-[#6B7280] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
