import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "max-w-[640px]",
  md: "max-w-[1100px]",
  lg: "max-w-[1280px]",
};

export function Container({ children, className, size = "md" }: ContainerProps) {
  return (
    <div className={cn("w-full mx-auto px-5 md:px-6 lg:px-8", sizeMap[size], className)}>
      {children}
    </div>
  );
}
