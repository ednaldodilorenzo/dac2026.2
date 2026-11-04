import {
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "danger";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  loading?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700",

  secondary:
    "bg-slate-100 text-slate-700 hover:bg-slate-200",

  outline:
    "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",

  danger:
    "bg-red-600 text-white hover:bg-red-700",
};

export function Button({
  children,
  variant = "primary",
  loading = false,
  disabled,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-lg px-4 py-2
        text-sm font-medium
        transition-colors
        focus:outline-none
        focus:ring-2
        focus:ring-brand-500
        focus:ring-offset-2
        disabled:cursor-not-allowed
        disabled:opacity-50
        cursor-pointer
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {loading ? "Carregando..." : children}
    </button>
  );
}