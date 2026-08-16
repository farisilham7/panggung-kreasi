import type { ReactNode } from "react";
import type { BadgeVariant } from "./badge.types";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
}

export default function Badge({
  children,
  variant = "primary",
}: BadgeProps) {
  const variants = {
    primary: "bg-primary text-white",

    success:
      "bg-green-100 text-green-700",

    warning:
      "bg-yellow-100 text-yellow-700",

    danger:
      "bg-red-100 text-red-700",

    secondary:
      "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        justify-center
        rounded-full

        whitespace-nowrap

        px-4
        py-1.5

        text-xs
        font-semibold

        transition-all
        duration-300

        ${variants[variant]}
      `}
    >
      {children}
    </span>
  );
}