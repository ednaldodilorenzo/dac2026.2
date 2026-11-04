import {
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
}

export function Input({
  label,
  error,
  icon,
  id,
  className = "",
  ...props
}: InputProps) {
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

      <div className="relative">
        {icon && (
          <div
            className="
              absolute left-3 top-1/2
              -translate-y-1/2
              text-slate-400
            "
          >
            {icon}
          </div>
        )}

        <input
          id={id}
          className={`
            w-full rounded-lg border bg-white
            px-3 py-2
            text-sm
            outline-none
            transition
            placeholder:text-slate-400

            ${icon ? "pl-10" : ""}

            ${
              error
                ? "border-red-500 focus:ring-2 focus:ring-red-100"
                : "border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            }

            disabled:cursor-not-allowed
            disabled:bg-slate-100
            disabled:text-slate-500

            ${className}
          `}
          {...props}
        />
      </div>

      {error && (
        <p className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}