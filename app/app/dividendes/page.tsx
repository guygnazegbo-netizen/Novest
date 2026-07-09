"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useNovestStore } from "@/lib/store";
import { computePositions, rendementOf } from "@/lib/calculations";
import { SignalBadge } from "@/components/novest/SignalBadge";
import { signalOf, scoreOf } from "@/lib/calculations";
import { formatFCFA, formatPourcentage } from "@/lib/format";
import { MOIS_LABELS } from "@/types";
import { EmptyState } from "@/components/novest/EmptyState";
import { CalendarDays } from "lucide-react";

export default function DividendesPage() {
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const catalogue = getCatalogue();
  const followed = useNovestStore((s) => s.followed);
  const params = useNovestStore((s) => s.params);
  const transactions = useNovestStore((s) => s.transactions);
  const dividendesRecus = useNovestStore((s) => s.dividendesRecus);

  const positions = useMemo(
    () => computePositions(transactions, dividendesRecus, catalogue),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [transactions, dividendesRecus]
  );
  const heldQty = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of positions) map.set(p.ticker, p.qty);
    return map;
  }, [positions]);

  const months = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth() + 1; // 1-12
    const result: { month: number; label: string; companies: typeof catalogue }[] = [];
    for (let i = 0; i < 12; i++) {
      const month = ((currentMonth - 1 + i) % 12) + 1;
      const companies = catalogue.filter((c) => c.moisDetachement === month && c.dividendeNet > 0);
      if (companies.length > 0) {
        result.push({ month, label: MOIS_LABELS[month - 1], companies });
      }
    }
    return result;
  }, [catalogue]);

  const aConfirmer = useMemo(
    () => catalogue.filter((c) => c.moisDetachement === 0 && c.dividendeNet > 0),
    [catalogue]
  );

  if (months.length === 0 && aConfirmer.length === 0) {
    return (
      <EmptyState
        icon={CalendarDays}
        title="Aucune donnée de dividende disponible"
        description="Ajoutez des sociétés au catalogue avec un dividende connu pour voir apparaître le calendrier."
      />
    );
  }

  return (
    <div className="space-y-8">
      {months.map(({ month, label, companies }) => {
        const montantAttendu = companies.reduce((sum, c) => {
          const qty = heldQty.get(c.ticker) ?? 0;
          return sum + qty * c.dividendeNet;
        }, 0);

        return (
          <div key={month}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-ink">{label}</h2>
              {montantAttendu > 0 && (
                <span className="text-sm font-mono font-numeric font-semibold text-action-700 tabular-nums">
                  {formatFCFA(montantAttendu)} attendus
                </span>
              )}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {companies.map((c) => {
                const isHeld = heldQty.has(c.ticker);
                const isFollowed = followed.includes(c.ticker);
                const signal = signalOf(scoreOf(c, params));
                return (
                  <div key={c.ticker} className="rounded-lg border border-surface-border bg-surface-card p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link href={`/app/action/${c.ticker}`} className="font-medium text-ink hover:text-brand transition-colors">
                          {c.nom}
                        </Link>
                        <p className="text-xs text-ink-muted">
                          {c.ticker}
                          {isHeld && " · ● détenu"}
                          {isFollowed && " · 👁 suivi"}
                        </p>
                      </div>
                      <SignalBadge signal={signal} showLabel={false} />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-sm">
                      <span className="font-mono font-numeric font-semibold text-ink tabular-nums">
                        {formatFCFA(c.dividendeNet)}
                      </span>
                      <span className="text-xs text-ink-muted">
                        Rendement {formatPourcentage(rendementOf(c))}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {aConfirmer.length > 0 && (
        <div>
          <h2 className="font-semibold text-ink mb-1">Dates à confirmer</h2>
          <p className="text-xs text-ink-muted mb-3">
            Ces sociétés versent un dividende mais leur mois de détachement n&apos;est pas encore connu.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {aConfirmer.map((c) => (
              <div key={c.ticker} className="rounded-lg border border-dashed border-surface-border bg-surface-card p-4">
                <Link href={`/app/action/${c.ticker}`} className="font-medium text-ink hover:text-brand transition-colors">
                  {c.nom}
                </Link>
                <p className="text-xs text-ink-muted">{c.ticker}</p>
                <p className="mt-1 font-mono font-numeric text-sm font-semibold text-ink tabular-nums">
                  {formatFCFA(c.dividendeNet)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
