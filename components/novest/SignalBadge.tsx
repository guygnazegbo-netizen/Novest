import type { Signal } from "@/types";
import { SIGNAL_LABELS } from "@/lib/calculations";
import { cn } from "@/lib/utils";

const SIGNAL_STYLES: Record<Signal, string> = {
  VERT: "bg-positive/10 text-positive",
  ORANGE: "bg-warning/10 text-warning",
  ROUGE: "bg-negative/10 text-negative",
};

const SIGNAL_DOT: Record<Signal, string> = {
  VERT: "bg-positive",
  ORANGE: "bg-warning",
  ROUGE: "bg-negative",
};

export function SignalBadge({
  signal,
  className,
  showLabel = true,
}: {
  signal: Signal;
  className?: string;
  showLabel?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        SIGNAL_STYLES[signal],
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", SIGNAL_DOT[signal])} />
      {signal}
      {showLabel && (
        <span className="font-normal opacity-80">· {SIGNAL_LABELS[signal]}</span>
      )}
    </span>
  );
}
