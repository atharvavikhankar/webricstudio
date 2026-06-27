import { cn } from "@/lib/utils";

interface TechBadgeProps {
  label: string;
  className?: string;
}

export function TechBadge({ label, className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-2.5 py-0.5 text-xs font-medium font-mono rounded-md bg-[#F3F4F6] text-[#374151] border border-[#E5E7EB]",
        className
      )}
    >
      {label}
    </span>
  );
}
