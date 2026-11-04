import {
  type TextareaHTMLAttributes,
} from "react";

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({
  label,
  error,
  id,
  className = "",
  ...props
}: TextareaProps) {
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

      <textarea
        id={id}
        className={`
          min-h-28 w-full resize-y
          rounded-lg border bg-white
          px-3 py-2 text-sm
          outline-none
          transition

          ${
            error
              ? "border-red-500"
              : "border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          }

          ${className}
        `}
        {...props}
      />

      {error && (
        <p className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}