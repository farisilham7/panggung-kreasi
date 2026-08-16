import type { InputProps } from "./input.types";

export default function Input({
  label,
  error,
  helperText,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-primary">
          {label}
        </label>
      )}

      <input
        {...props}
        className={`
          h-12
          w-full
          rounded-xl
          border
          border-border
          bg-surface
          px-4
          outline-none
          transition
          focus:border-primary
          focus:ring-2
          focus:ring-primary/10
          disabled:bg-gray-100
          ${className}
        `}
      />

      {helperText && !error && (
        <p className="text-xs text-text-secondary">
          {helperText}
        </p>
      )}

      {error && (
        <p className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}