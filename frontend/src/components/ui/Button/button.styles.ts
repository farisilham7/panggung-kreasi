import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  `
    inline-flex
    items-center
    justify-center
    rounded-md
    font-medium
    transition-all
    duration-200
    disabled:pointer-events-none
    disabled:opacity-50
  `,
  {
    variants: {
      variant: {
        primary: `
          bg-primary
          text-white
          hover:opacity-90
        `,

        secondary: `
          bg-secondary
          text-primary
        `,

        outline: `
          border
          border-border
          bg-white
          text-primary
          hover:bg-secondary
        `,

        danger: `
          bg-danger
          text-white
        `,

        ghost: `
          bg-transparent
          text-primary
          hover:bg-secondary
        `,
      },

      size: {
        sm: "h-9 px-4 text-sm",

        md: "h-11 px-5",

        lg: "h-12 px-6 text-lg",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);