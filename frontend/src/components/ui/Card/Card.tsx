import type { ReactNode } from "react";
import { cn } from "../../../utils/cn";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border bg-surface shadow-card",
        className
      )}
    >
      {children}
    </div>
  );
}