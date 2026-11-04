import { type ReactNode } from "react";
import { Card } from "./index.ts";

interface StatCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  description?: string;
}

export function StatCard({
  title,
  value,
  icon,
  description,
}: StatCardProps) {
  return (
    <Card>
      <div className="flex items-center gap-4">
        <div
          className="
            flex size-11 items-center justify-center
            rounded-xl
            bg-brand-100
            text-brand-600
          "
        >
          {icon}
        </div>

        <div>
          <strong
            className="
              block text-2xl
              font-bold text-slate-900
            "
          >
            {value}
          </strong>

          <span className="text-sm text-slate-500">
            {title}
          </span>
        </div>
      </div>

      {description && (
        <p className="mt-4 text-xs text-slate-500">
          {description}
        </p>
      )}
    </Card>
  );
}