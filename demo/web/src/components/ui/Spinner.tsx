interface SpinnerProps {
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "size-4",
  md: "size-6",
  lg: "size-9",
};

export function Spinner({
  size = "md",
}: SpinnerProps) {
  return (
    <div
      className={`
        animate-spin rounded-full
        border-2 border-slate-200
        border-t-brand-600
        ${sizes[size]}
      `}
      role="status"
      aria-label="Carregando"
    />
  );
}