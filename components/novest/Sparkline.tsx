import type { PricePoint } from "@/types";

export function Sparkline({
  data,
  width = 96,
  height = 32,
  className,
}: {
  data: PricePoint[];
  width?: number;
  height?: number;
  className?: string;
}) {
  if (!data || data.length < 2) {
    return (
      <svg width={width} height={height} className={className}>
        <line
          x1="0"
          y1={height / 2}
          x2={width}
          y2={height / 2}
          stroke="#E2E8F0"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
      </svg>
    );
  }

  const values = data.map((d) => d.cours);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const isUp = values[values.length - 1] >= values[0];

  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return `${x},${y}`;
  });

  return (
    <svg width={width} height={height} className={className}>
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke={isUp ? "#16A34A" : "#DC2626"}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
