"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TrendingUp, TrendingDown, Eye, EyeOff } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import { computePositions } from "@/lib/calculations";
import { signalOf, scoreOf } from "@/lib/calculations";
import { SignalBadge } from "@/components/novest/SignalBadge";
import { StatCard } from "@/components/novest/StatCard";
import { PriceChart } from "@/components/novest/action/PriceChart";
import { ScoreCriteria } from "@/components/novest/action/ScoreCriteria";
import { NewsCard } from "@/components/novest/NewsCard";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PAYS_UEMOA, MOIS_LABELS } from "@/types";
import { formatFCFA, formatPourcentage } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ActionFicheClient({ ticker }: { ticker: string }) {
  const getCompany = useNovestStore((s) => s.getCompany);
  const params = useNovestStore((s) => s.params);
  const priceHistory = useNovestStore((s) => s.priceHistory);
  const setPriceHistory = useNovestStore((s) => s.setPriceHistory);
  const followed = useNovestStore((s) => s.followed);
  const toggleFollow = useNovestStore((s) => s.toggleFollow);
  const transactions = useNovestStore((s) => s.transactions);
  const dividendesRecus = useNovestStore((s) => s.dividendesRecus);
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const notes = useNovestStore((s) => s.notes);
  const setNote = useNovestStore((s) => s.setNote);
  const news = useNovestStore((s) => s.news);

  const company = getCompany(ticker);
  const [noteDraft, setNoteDraft] = useState(notes[ticker] ?? "");

  const position = useMemo(() => {
    const positions = computePositions(transactions, dividendesRecus, getCatalogue());
    return positions.find((p) => p.ticker === ticker);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transactions, dividendesRecus, ticker]);

  const tickerNews = useMemo(
    () => news.filter((n) => n.ticker === ticker),
    [news, ticker]
  );

  if (!company) return null;

  const isFollowed = followed.includes(ticker);
  const score = scoreOf(company, params);
  const signal = signalOf(score);
  const tendanceOk = company.tendance6mPct >= params.seuilTendance;
  const rendement = company.cours > 0 ? (company.dividendeNet / company.cours) * 100 : 0;

  return (
    <div>
      {/* En-tête */}
      <div className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm mb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-medium text-ink-muted">{company.ticker}</span>
              <SignalBadge signal={signal} />
            </div>
            <h1 className="mt-1 text-2xl font-bold text-ink">{company.nom}</h1>
            <p className="text-sm text-ink-muted">
              {company.secteur} · {PAYS_UEMOA[company.pays] ?? company.pays}
            </p>
          </div>
          <Button variant={isFollowed ? "outline" : "action"} onClick={() => toggleFollow(ticker)}>
            {isFollowed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {isFollowed ? "Suivi" : "Suivre"}
          </Button>
        </div>
        <div className="mt-4 flex items-end gap-4">
          <p className="font-mono font-numeric text-3xl sm:text-4xl font-bold text-ink tabular-nums whitespace-nowrap">
            {formatFCFA(company.cours)}
          </p>
          <p
            className={cn(
              "flex items-center gap-1 mb-1 font-mono font-numeric text-sm font-semibold tabular-nums",
              tendanceOk ? "text-positive" : "text-negative"
            )}
          >
            {tendanceOk ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            {formatPourcentage(company.tendance6mPct)} sur 6 mois
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Colonne principale */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm">
            <h2 className="font-semibold text-ink mb-3">Évolution du cours</h2>
            <PriceChart
              ticker={ticker}
              history={priceHistory[ticker] ?? []}
              pru={position?.pru}
              onHistoryLoaded={(points) => setPriceHistory(ticker, points)}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Dividende net/action" value={company.dividendeNet > 0 ? formatFCFA(company.dividendeNet) : "—"} />
            <StatCard label="Exercice" value={company.exerciceDividende} />
            <StatCard label="Rendement" value={formatPourcentage(rendement)} />
            <StatCard
              label="Prochain détachement"
              value={company.moisDetachement > 0 ? MOIS_LABELS[company.moisDetachement - 1] : "Inconnu"}
            />
          </div>

          <ScoreCriteria company={company} params={params} />

          {position && (
            <div className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm">
              <h2 className="font-semibold text-ink mb-3">Ma position</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <StatCard label="Quantité" value={String(position.qty)} />
                <StatCard label="PRU" value={formatFCFA(position.pru)} />
                <StatCard
                  label="Plus/moins-value"
                  value={formatFCFA(position.plusValue)}
                  variation={position.plusValuePct}
                  variationLabel={formatPourcentage(position.plusValuePct)}
                />
                <StatCard label="Dividendes reçus" value={formatFCFA(position.dividendesRecus)} highlight />
              </div>
            </div>
          )}
        </div>

        {/* Colonne latérale */}
        <div className="space-y-6">
          <div className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-ink">Actualités</h2>
              <Button asChild variant="ghost" size="sm">
                <Link href={`/app/actus?ticker=${ticker}`}>Voir tout</Link>
              </Button>
            </div>
            {tickerNews.length === 0 ? (
              <p className="text-sm text-ink-muted">
                Aucune actualité pour {company.ticker}. Utilisez &laquo;&nbsp;Actualiser (IA)&nbsp;&raquo;
                depuis l&apos;onglet Actus.
              </p>
            ) : (
              <div className="space-y-3">
                {tickerNews.slice(0, 3).map((n) => (
                  <NewsCard key={n.id} item={n} />
                ))}
              </div>
            )}
          </div>

          <div className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm">
            <h2 className="font-semibold text-ink mb-3">Notes personnelles</h2>
            <Textarea
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              onBlur={() => setNote(ticker, noteDraft)}
              placeholder="Vos observations sur cette valeur…"
              rows={6}
            />
          </div>

          <Button asChild variant="action" className="w-full">
            <Link href={`/app/simulateur?ticker=${ticker}`}>Simuler un achat</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
