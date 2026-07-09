"use client";

import Link from "next/link";
import { X, TrendingUp, TrendingDown } from "lucide-react";
import type { Company, PricePoint, SignalParams } from "@/types";
import { rendementOf, scoreOf, signalOf } from "@/lib/calculations";
import { SignalBadge } from "@/components/novest/SignalBadge";
import { Sparkline } from "@/components/novest/Sparkline";
import { Button } from "@/components/ui/button";
import { formatFCFA, formatPourcentage } from "@/lib/format";
import { PAYS_UEMOA } from "@/types";
import { cn } from "@/lib/utils";

export function SignalCard({
  company,
  params,
  history,
  onUnfollow,
}: {
  company: Company;
  params: SignalParams;
  history: PricePoint[];
  onUnfollow: () => void;
}) {
  const rendement = rendementOf(company);
  const score = scoreOf(company, params);
  const signal = signalOf(score);
  const rendementOk = rendement >= params.seuilRendement;
  const tendanceOk = company.tendance6mPct >= params.seuilTendance;

  return (
    <div className="rounded-lg border border-surface-border bg-surface-card p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={`/app/action/${company.ticker}`}
            className="font-semibold text-ink hover:text-brand transition-colors"
          >
            {company.nom}
          </Link>
          <p className="text-xs text-ink-muted truncate">
            {company.ticker} · {company.secteur} · {PAYS_UEMOA[company.pays] ?? company.pays}
          </p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <SignalBadge signal={signal} showLabel={false} />
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onUnfollow} aria-label="Ne plus suivre">
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <p className="font-mono font-numeric text-xl font-bold text-ink tabular-nums">
          {formatFCFA(company.cours)}
        </p>
        <Sparkline data={history} />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        <div>
          <p className="text-ink-muted">Rendement</p>
          <p
            className={cn(
              "font-mono font-numeric font-semibold tabular-nums",
              rendementOk ? "text-positive" : "text-ink"
            )}
          >
            {formatPourcentage(rendement)}
          </p>
        </div>
        <div>
          <p className="text-ink-muted">Tendance 6m</p>
          <p
            className={cn(
              "flex items-center gap-0.5 font-mono font-numeric font-semibold tabular-nums",
              tendanceOk ? "text-positive" : "text-negative"
            )}
          >
            {tendanceOk ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {formatPourcentage(company.tendance6mPct)}
          </p>
        </div>
        <div>
          <p className="text-ink-muted">Croissance</p>
          <p className="font-semibold text-ink capitalize">{company.croissanceResultat}</p>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-surface-border text-xs flex items-center justify-between">
        <span className="text-ink-muted">Dividende {company.exerciceDividende}</span>
        <span className="font-mono font-numeric font-semibold text-ink tabular-nums">
          {company.dividendeNet > 0 ? formatFCFA(company.dividendeNet) : "—"}
        </span>
      </div>
    </div>
  );
}
