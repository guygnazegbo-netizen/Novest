import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  variation,
  variationLabel,
  highlight = false,
  className,
}: {
  label: string;
  value: string;
  variation?: number;
  variationLabel?: string;
  highlight?: boolean;
  className?: string;
}) {
  const isPositive = (variation ?? 0) >= 0;

  return (
    <div
      className={cn(
        "rounded-lg border border-surface-border bg-surface-card p-4 shadow-sm",
        className
      )}
    >
      <p className="text-xs text-ink-muted">{label}</p>
      <p
        className={cn(
          "mt-1 font-mono font-numeric text-2xl font-bold tabular-nums",
          highlight ? "text-action-700" : "text-ink"
        )}
      >
        {value}
      </p>
      {variation !== undefined && (
        <p
          className={cn(
            "mt-1 flex items-center gap-1 text-sm font-numeric tabular-nums",
            isPositive ? "text-positive" : "text-negative"
          )}
        >
          {isPositive ? (
            <ArrowUp className="h-3.5 w-3.5" />
          ) : (
            <ArrowDown className="h-3.5 w-3.5" />
          )}
          {variationLabel}
        </p>
      )}
    </div>
  );
}
