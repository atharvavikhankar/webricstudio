import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-semibold tracking-widest uppercase text-[#6B7280] mb-3",
        className
      )}
    >
      {children}
    </span>
  );
}
