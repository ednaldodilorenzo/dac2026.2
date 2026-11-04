import {
  type SelectHTMLAttributes,
  type ReactNode,
} from "react";

interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  children: ReactNode;
}

export function Select({
  label,
  error,
  id,
  children,
  className = "",
  ...props
}: SelectProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}

      <select
        id={id}
        className={`
          w-full rounded-lg border
          bg-white px-3 py-2
          text-sm outline-none
          focus:border-brand-500
          focus:ring-2 focus:ring-brand-100

          ${error ? "border-red-500" : "border-slate-300"}

          ${className}
        `}
        {...props}
      >
        {children}
      </select>

      {error && (
        <p className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}