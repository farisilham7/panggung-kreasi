import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { ButtonVariant } from "./button.types";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const variants = {
    primary: `
      bg-primary
      text-white
      border border-primary

      hover:bg-primary/90
      hover:-translate-y-0.5
      hover:shadow-xl

      active:scale-95

      focus:outline-none
      focus:ring-4
      focus:ring-primary/20
    `,

    secondary: `
      bg-secondary
      text-primary
      border border-secondary

      hover:bg-secondary/90
      hover:-translate-y-0.5
      hover:shadow-xl

      active:scale-95

      focus:outline-none
      focus:ring-4
      focus:ring-secondary/40
    `,

    outline: `
      bg-white
      text-primary
      border border-border

      hover:border-primary
      hover:bg-primary
      hover:text-white

      hover:-translate-y-0.5
      hover:shadow-lg

      active:scale-95

      focus:outline-none
      focus:ring-4
      focus:ring-primary/10
    `,

    danger: `
      bg-red-600
      text-white
      border border-red-600

      hover:bg-red-700
      hover:border-red-700

      hover:-translate-y-0.5
      hover:shadow-xl

      active:scale-95

      focus:outline-none
      focus:ring-4
      focus:ring-red-300
    `,
  };

  return (
    <button
      type={type}
      {...props}
      className={`
        inline-flex
        items-center
        justify-center
        gap-2

        shrink-0

        whitespace-nowrap

        rounded-2xl

        px-6
        py-3

        font-semibold
        leading-none

        transition-all
        duration-300
        ease-out

        disabled:pointer-events-none
        disabled:opacity-50

        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}