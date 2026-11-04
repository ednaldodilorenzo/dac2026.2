import {
  AlertCircle,
  CheckCircle2,
  Info,
  TriangleAlert,
} from "lucide-react";

type AlertVariant =
  | "success"
  | "info"
  | "warning"
  | "error";

interface AlertProps {
  variant?: AlertVariant;
  title: string;
  children?: React.ReactNode;
}

const styles = {
  success: {
    container: "border-green-200 bg-green-50 text-green-800",
    icon: CheckCircle2,
  },

  info: {
    container: "border-blue-200 bg-blue-50 text-blue-800",
    icon: Info,
  },

  warning: {
    container: "border-amber-200 bg-amber-50 text-amber-800",
    icon: TriangleAlert,
  },

  error: {
    container: "border-red-200 bg-red-50 text-red-800",
    icon: AlertCircle,
  },
};

export function Alert({
  variant = "info",
  title,
  children,
}: AlertProps) {
  const style = styles[variant];
  const Icon = style.icon;

  return (
    <div
      className={`
        flex gap-3 rounded-lg border p-4
        ${style.container}
      `}
    >
      <Icon
        size={20}
        className="mt-0.5 shrink-0"
      />

      <div>
        <p className="text-sm font-semibold">
          {title}
        </p>

        {children && (
          <div className="mt-1 text-sm opacity-90">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}