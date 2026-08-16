import { Search } from "lucide-react";
import type { InputHTMLAttributes } from "react";

type SearchInputProps =
  InputHTMLAttributes<HTMLInputElement>;

export default function SearchInput({
  className = "",
  ...props
}: SearchInputProps) {
  return (
    <div className="relative w-full group">
      <Search
        size={20}
        className="
          pointer-events-none
          absolute
          left-5
          top-1/2
          -translate-y-1/2
          text-text-secondary
          transition-colors
          duration-300
          group-focus-within:text-primary
        "
      />

      <input
        {...props}
        className={`
  h-16
  w-full
  rounded-2xl
  border
  border-border
  bg-white
  pl-14
  pr-5
  text-base
  text-text-primary
  placeholder:text-text-secondary

  outline-none

  transition-all
  duration-300

  hover:border-primary/20
  hover:shadow-lg

  focus:border-primary
  focus:ring-4
  focus:ring-primary/10
  focus:shadow-lg

  ${className}
`}
      />
    </div>
  );
}