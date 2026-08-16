import type { ReactNode } from "react";
import type { FilterChipVariant } from "./filterchip.types";

interface FilterChipProps {
  children: ReactNode;
  variant?: FilterChipVariant;
  active?: boolean;
  onClick?: () => void;
}

export default function FilterChip({
  children,
  variant = "primary",
  active = false,
  onClick,
}: FilterChipProps) {
  const variants = {
    primary: {
      bg: "bg-primary",
      text: "text-white",
      hover: "hover:brightness-110",
    },

    secondary: {
      bg: "bg-gray-100",
      text: "text-gray-700",
      hover: "hover:bg-gray-200",
    },

    success: {
      bg: "bg-green-100",
      text: "text-green-700",
      hover: "hover:bg-green-200",
    },

    warning: {
      bg: "bg-yellow-100",
      text: "text-yellow-700",
      hover: "hover:bg-yellow-200",
    },

    danger: {
      bg: "bg-red-100",
      text: "text-red-700",
      hover: "hover:bg-red-200",
    },
  };

  const style = variants[variant];

  return (
    <button
      onClick={onClick}
      className={`
        inline-flex
        items-center
        rounded-full
        px-5
        py-2.5

        text-sm
        font-semibold

        transition-all
        duration-300
        ease-out

        hover:-translate-y-0.5
        hover:shadow-md

        active:scale-95

        ${
          active
            ? `${style.bg} ${style.text} shadow-md`
            : `${style.bg}/70 ${style.text} ${style.hover}`
        }
      `}
    >
      {children}
    </button>
  );
}