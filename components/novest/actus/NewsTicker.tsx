"use client";

import { useMemo } from "react";
import { useNovestStore } from "@/lib/store";
import { formatFCFA, formatNombre } from "@/lib/format";

export function NewsTicker() {
  const followed = useNovestStore((s) => s.followed);
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const catalogue = getCatalogue();

  const quotes = useMemo(() => {
    const base = catalogue.filter((c) => followed.includes(c.ticker));
    return (base.length > 0 ? base : catalogue).slice(0, 12);
  }, [catalogue, followed]);

  if (quotes.length === 0) return null;

  const track = [...quotes, ...quotes];

  return (
    <div className="w-full bg-brand text-white text-xs py-2 overflow-hidden">
      <div className="flex animate-ticker hover:[animation-play-state:paused] whitespace-nowrap gap-8 w-max">
        {track.map((q, i) => {
          const up = q.tendance6mPct >= 0;
          return (
            <span key={`${q.ticker}-${i}`} className="flex items-center gap-2 shrink-0">
              <span className="font-bold">{q.ticker}</span>
              <span className="font-mono font-numeric text-white/70">{formatFCFA(q.cours)}</span>
              <span className={`font-mono font-numeric ${up ? "text-green-400" : "text-red-400"}`}>
                {up ? "▲" : "▼"} {formatNombre(Math.abs(q.tendance6mPct), 1)} %
              </span>
              <span className="text-white/30 ml-4">|</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
