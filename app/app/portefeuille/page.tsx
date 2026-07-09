"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Trash2, Wallet } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import { computePositions, computePortfolioSummary } from "@/lib/calculations";
import { StatCard } from "@/components/novest/StatCard";
import { EmptyState } from "@/components/novest/EmptyState";
import { TransactionDialog } from "@/components/novest/portefeuille/TransactionDialog";
import { DividendeDialog } from "@/components/novest/portefeuille/DividendeDialog";
import { Button } from "@/components/ui/button";
import { formatFCFA, formatPourcentage, formatDate } from "@/lib/format";

export default function PortefeuillePage() {
  const transactions = useNovestStore((s) => s.transactions);
  const dividendesRecus = useNovestStore((s) => s.dividendesRecus);
  const removeTransaction = useNovestStore((s) => s.removeTransaction);
  const getCatalogue = useNovestStore((s) => s.getCatalogue);

  const catalogue = getCatalogue();
  const positions = useMemo(
    () => computePositions(transactions, dividendesRecus, catalogue),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [transactions, dividendesRecus]
  );
  const summary = computePortfolioSummary(positions);

  const historique = useMemo(
    () => [...transactions].sort((a, b) => b.date.localeCompare(a.date)),
    [transactions]
  );

  function companyName(ticker: string) {
    return catalogue.find((c) => c.ticker === ticker)?.nom ?? ticker;
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 flex-1">
          <StatCard label="Valeur actuelle" value={formatFCFA(summary.valeurActuelle)} />
          <StatCard label="Investi" value={formatFCFA(summary.investi)} />
          <StatCard
            label="Plus/moins-value latente"
            value={formatFCFA(summary.plusValue)}
            variation={summary.plusValuePct}
            variationLabel={formatPourcentage(summary.plusValuePct)}
          />
          <StatCard label="Dividendes reçus" value={formatFCFA(summary.dividendesRecus)} highlight />
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <TransactionDialog />
        <DividendeDialog />
      </div>

      {positions.length === 0 ? (
        <EmptyState
          icon={Wallet}
          title="Aucune position enregistrée"
          description="Ajoutez votre première transaction pour commencer à suivre votre portefeuille réel."
        />
      ) : (
        <div className="rounded-lg border border-surface-border bg-surface-card shadow-sm overflow-x-auto mb-8">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-surface-border text-left text-xs text-ink-muted">
                <th className="px-4 py-3 font-medium">Société</th>
                <th className="px-4 py-3 font-medium text-right">Quantité</th>
                <th className="px-4 py-3 font-medium text-right">PRU</th>
                <th className="px-4 py-3 font-medium text-right">Cours</th>
                <th className="px-4 py-3 font-medium text-right">Valeur</th>
                <th className="px-4 py-3 font-medium text-right">+/- value</th>
                <th className="px-4 py-3 font-medium text-right">Dividendes</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((p) => (
                <tr key={p.ticker} className="border-b border-surface-border last:border-0 hover:bg-surface/60">
                  <td className="px-4 py-3">
                    <Link href={`/app/action/${p.ticker}`} className="font-medium text-ink hover:text-brand transition-colors">
                      {companyName(p.ticker)}
                    </Link>
                    <p className="text-xs text-ink-muted">{p.ticker}</p>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-numeric tabular-nums">{p.qty}</td>
                  <td className="px-4 py-3 text-right font-mono font-numeric tabular-nums">{formatFCFA(p.pru)}</td>
                  <td className="px-4 py-3 text-right font-mono font-numeric tabular-nums">{formatFCFA(p.coursActuel)}</td>
                  <td className="px-4 py-3 text-right font-mono font-numeric tabular-nums">{formatFCFA(p.valeur)}</td>
                  <td
                    className={`px-4 py-3 text-right font-mono font-numeric tabular-nums ${
                      p.plusValue >= 0 ? "text-positive" : "text-negative"
                    }`}
                  >
                    {formatFCFA(p.plusValue)} ({formatPourcentage(p.plusValuePct)})
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-numeric tabular-nums">{formatFCFA(p.dividendesRecus)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="font-semibold text-ink mb-3">Historique des transactions</h2>
      {historique.length === 0 ? (
        <p className="text-sm text-ink-muted">Aucune transaction enregistrée.</p>
      ) : (
        <div className="space-y-2">
          {historique.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between rounded-lg border border-surface-border bg-surface-card px-4 py-3 text-sm shadow-sm"
            >
              <div>
                <span
                  className={`inline-block mr-2 rounded px-1.5 py-0.5 text-xs font-medium ${
                    t.type === "achat" ? "bg-positive/10 text-positive" : "bg-negative/10 text-negative"
                  }`}
                >
                  {t.type === "achat" ? "Achat" : "Vente"}
                </span>
                <span className="font-medium text-ink">{companyName(t.ticker)}</span>
                <span className="text-ink-muted"> · {t.qty} @ {formatFCFA(t.price)}</span>
                <span className="text-ink-muted"> · {formatDate(t.date)}</span>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeTransaction(t.id)} aria-label="Supprimer">
                <Trash2 className="h-4 w-4 text-negative" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
