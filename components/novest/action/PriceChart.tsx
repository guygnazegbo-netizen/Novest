"use client";

import { useMemo, useState } from "react";
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
  ReferenceLine,
} from "recharts";
import { History, RefreshCw } from "lucide-react";
import type { PricePoint } from "@/types";
import { formatFCFA, formatPourcentage, formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/novest/EmptyState";

function movingAverage3(data: PricePoint[]): (number | null)[] {
  return data.map((_, i) => {
    if (i < 2) return null;
    const window = data.slice(i - 2, i + 1);
    return window.reduce((s, p) => s + p.cours, 0) / window.length;
  });
}

function CustomTooltip({
  active,
  payload,
  firstValue,
}: {
  active?: boolean;
  payload?: { payload: { date: string; cours: number } }[];
  firstValue: number;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0].payload;
  const variation = firstValue > 0 ? ((point.cours - firstValue) / firstValue) * 100 : 0;
  return (
    <div className="rounded-md border border-surface-border bg-surface-card px-3 py-2 shadow-lg text-xs">
      <p className="text-ink-muted">{formatDate(point.date)}</p>
      <p className="font-mono font-numeric font-semibold text-ink tabular-nums">
        {formatFCFA(point.cours)}
      </p>
      <p
        className={`font-mono font-numeric tabular-nums ${
          variation >= 0 ? "text-positive" : "text-negative"
        }`}
      >
        {formatPourcentage(variation)} depuis le début
      </p>
    </div>
  );
}

export function PriceChart({
  ticker,
  history,
  pru,
  onHistoryLoaded,
}: {
  ticker: string;
  history: PricePoint[];
  pru?: number;
  onHistoryLoaded: (points: PricePoint[]) => void;
}) {
  const [loading, setLoading] = useState(false);

  const sorted = useMemo(
    () => [...history].sort((a, b) => a.date.localeCompare(b.date)),
    [history]
  );

  const chartData = useMemo(() => {
    const ma = movingAverage3(sorted);
    return sorted.map((p, i) => ({ ...p, ma: ma[i] }));
  }, [sorted]);

  const { minPoint, maxPoint } = useMemo(() => {
    if (sorted.length === 0) return { minPoint: null, maxPoint: null };
    let min = sorted[0];
    let max = sorted[0];
    for (const p of sorted) {
      if (p.cours < min.cours) min = p;
      if (p.cours > max.cours) max = p;
    }
    return { minPoint: min, maxPoint: max };
  }, [sorted]);

  async function handleLoadHistory() {
    setLoading(true);
    try {
      const res = await fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticker }),
      });
      if (!res.ok) throw new Error("Échec du chargement");
      const data = await res.json();
      if (Array.isArray(data.history)) {
        onHistoryLoaded(data.history);
      }
    } catch {
      // géré via toast au niveau de la page si besoin
    } finally {
      setLoading(false);
    }
  }

  if (sorted.length < 2) {
    return (
      <div>
        <EmptyState
          icon={History}
          title="Pas encore d'historique de cours"
          description="Chargez l'historique via l'IA, ou modifiez le cours dans le Catalogue pour commencer à construire la courbe."
        />
        <Button
          variant="outline"
          size="sm"
          className="mt-3"
          onClick={handleLoadHistory}
          disabled={loading}
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Charger l&apos;historique (IA)
        </Button>
      </div>
    );
  }

  const firstValue = sorted[0].cours;

  return (
    <div>
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis
              dataKey="date"
              tickFormatter={(d) => formatDate(d)}
              tick={{ fontSize: 11, fill: "#64748B" }}
              axisLine={{ stroke: "#E2E8F0" }}
              tickLine={false}
            />
            <YAxis
              orientation="right"
              domain={["auto", "auto"]}
              tick={{ fontSize: 11, fill: "#64748B" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => new Intl.NumberFormat("fr-FR").format(v)}
            />
            <Tooltip content={<CustomTooltip firstValue={firstValue} />} />
            {pru !== undefined && pru > 0 && (
              <ReferenceLine
                y={pru}
                stroke="#1E3A8A"
                strokeDasharray="4 4"
                label={{
                  value: `PRU ${formatFCFA(pru)}`,
                  fontSize: 11,
                  fill: "#1E3A8A",
                  position: "insideTopLeft",
                }}
              />
            )}
            <Line
              type="monotone"
              dataKey="ma"
              stroke="#F6A500"
              strokeWidth={1.5}
              strokeDasharray="2 2"
              dot={false}
              connectNulls
            />
            <Line
              type="monotone"
              dataKey="cours"
              stroke="#1E3A8A"
              strokeWidth={2.25}
              dot={false}
              activeDot={{ r: 4 }}
            />
            {minPoint && (
              <ReferenceDot
                x={minPoint.date}
                y={minPoint.cours}
                r={4}
                fill="#DC2626"
                stroke="none"
              />
            )}
            {maxPoint && (
              <ReferenceDot
                x={maxPoint.date}
                y={maxPoint.cours}
                r={4}
                fill="#16A34A"
                stroke="none"
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-ink-muted">
        <span>{formatDate(sorted[0].date)}</span>
        <Button variant="ghost" size="sm" onClick={handleLoadHistory} disabled={loading}>
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Recharger (IA)
        </Button>
        <span>{formatDate(sorted[sorted.length - 1].date)}</span>
      </div>
    </div>
  );
}
