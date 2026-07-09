"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpDown, Eye, EyeOff } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import { computePositions, rendementOf, scoreOf, signalOf } from "@/lib/calculations";
import { SignalBadge } from "@/components/novest/SignalBadge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatFCFA, formatPourcentage } from "@/lib/format";
import { SECTEURS } from "@/types";
import { cn } from "@/lib/utils";

type SortKey = "score" | "rendement" | "tendance" | "cours";

function SortHeader({
  label,
  sortK,
  activeKey,
  onSort,
}: {
  label: string;
  sortK: SortKey;
  activeKey: SortKey;
  onSort: (key: SortKey) => void;
}) {
  return (
    <button
      onClick={() => onSort(sortK)}
      className={cn(
        "flex items-center gap-1 font-medium",
        activeKey === sortK ? "text-brand" : "text-ink-muted"
      )}
    >
      {label}
      <ArrowUpDown className="h-3 w-3" />
    </button>
  );
}

export default function ClassementPage() {
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const catalogue = getCatalogue();
  const params = useNovestStore((s) => s.params);
  const followed = useNovestStore((s) => s.followed);
  const toggleFollow = useNovestStore((s) => s.toggleFollow);
  const transactions = useNovestStore((s) => s.transactions);
  const dividendesRecus = useNovestStore((s) => s.dividendesRecus);

  const [secteur, setSecteur] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("score");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const heldTickers = useMemo(
    () => new Set(computePositions(transactions, dividendesRecus, catalogue).map((p) => p.ticker)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [transactions, dividendesRecus]
  );

  const rows = useMemo(() => {
    const filtered = secteur === "all" ? catalogue : catalogue.filter((c) => c.secteur === secteur);
    const enriched = filtered.map((c) => ({
      company: c,
      score: scoreOf(c, params),
      signal: signalOf(scoreOf(c, params)),
      rendement: rendementOf(c),
    }));
    enriched.sort((a, b) => {
      let diff = 0;
      if (sortKey === "score") diff = a.score - b.score;
      else if (sortKey === "rendement") diff = a.rendement - b.rendement;
      else if (sortKey === "tendance") diff = a.company.tendance6mPct - b.company.tendance6mPct;
      else diff = a.company.cours - b.company.cours;
      return sortDir === "asc" ? diff : -diff;
    });
    return enriched;
  }, [catalogue, secteur, sortKey, sortDir, params]);

  function toggleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
        <p className="text-sm text-ink-muted">
          {rows.length} société{rows.length > 1 ? "s" : ""}
        </p>
        <Select value={secteur} onValueChange={setSecteur}>
          <SelectTrigger className="w-full sm:w-56">
            <SelectValue placeholder="Tous les secteurs" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les secteurs</SelectItem>
            {SECTEURS.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-lg border border-surface-border bg-surface-card shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[780px]">
          <thead>
            <tr className="border-b border-surface-border text-left text-xs">
              <th className="px-4 py-3 font-medium text-ink-muted">Rang</th>
              <th className="px-4 py-3 font-medium text-ink-muted">Société</th>
              <th className="px-4 py-3 text-right">
                <SortHeader label="Rendement" sortK="rendement" activeKey={sortKey} onSort={toggleSort} />
              </th>
              <th className="px-4 py-3 text-right">
                <SortHeader label="Tendance" sortK="tendance" activeKey={sortKey} onSort={toggleSort} />
              </th>
              <th className="px-4 py-3 text-right">
                <SortHeader label="Cours" sortK="cours" activeKey={sortKey} onSort={toggleSort} />
              </th>
              <th className="px-4 py-3 text-center">
                <SortHeader label="Signal" sortK="score" activeKey={sortKey} onSort={toggleSort} />
              </th>
              <th className="px-4 py-3 text-center font-medium text-ink-muted">Statut</th>
              <th className="px-4 py-3 text-center font-medium text-ink-muted">Suivre</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const isFollowed = followed.includes(row.company.ticker);
              const isHeld = heldTickers.has(row.company.ticker);
              return (
                <tr key={row.company.ticker} className="border-b border-surface-border last:border-0 hover:bg-surface/60">
                  <td className="px-4 py-3 text-ink-muted font-mono font-numeric tabular-nums">{i + 1}</td>
                  <td className="px-4 py-3">
                    <Link href={`/app/action/${row.company.ticker}`} className="font-medium text-ink hover:text-brand transition-colors">
                      {row.company.nom}
                    </Link>
                    <p className="text-xs text-ink-muted">{row.company.ticker} · {row.company.secteur}</p>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-numeric tabular-nums">
                    {formatPourcentage(row.rendement)}
                  </td>
                  <td
                    className={cn(
                      "px-4 py-3 text-right font-mono font-numeric tabular-nums",
                      row.company.tendance6mPct >= params.seuilTendance ? "text-positive" : "text-negative"
                    )}
                  >
                    {formatPourcentage(row.company.tendance6mPct)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-numeric tabular-nums">
                    {formatFCFA(row.company.cours)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <SignalBadge signal={row.signal} showLabel={false} />
                  </td>
                  <td className="px-4 py-3 text-center text-xs text-ink-muted">
                    {isHeld && <span title="Détenu">●</span>}
                    {isHeld && isFollowed && " "}
                    {isFollowed && <span title="Suivi">👁</span>}
                    {!isHeld && !isFollowed && "—"}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => toggleFollow(row.company.ticker)}
                      aria-label={isFollowed ? "Ne plus suivre" : "Suivre"}
                    >
                      {isFollowed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
