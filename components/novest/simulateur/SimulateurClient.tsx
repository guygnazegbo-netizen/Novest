"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Info } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import { StatCard } from "@/components/novest/StatCard";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatFCFA, formatPourcentage } from "@/lib/format";

export function SimulateurClient() {
  const searchParams = useSearchParams();
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const catalogue = getCatalogue();
  const fraisCourtageDefaut = useNovestStore((s) => s.params.fraisCourtageDefaut);

  const initialTicker = searchParams.get("ticker") ?? catalogue[0]?.ticker ?? "";

  const [ticker, setTicker] = useState(initialTicker);
  const [montant, setMontant] = useState<number>(500000);
  const [frais, setFrais] = useState<number>(fraisCourtageDefaut);

  const company = catalogue.find((c) => c.ticker === ticker);

  const result = useMemo(() => {
    if (!company || company.cours <= 0) return null;
    const coutParAction = company.cours * (1 + frais / 100);
    const nbActions = Math.floor(montant / coutParAction);
    const coutTotal = nbActions * coutParAction;
    const reliquat = montant - coutTotal;
    const dividendeAnnuel = nbActions * company.dividendeNet;
    const rendementNet = coutTotal > 0 ? (dividendeAnnuel / coutTotal) * 100 : 0;
    return { nbActions, coutTotal, reliquat, dividendeAnnuel, rendementNet };
  }, [company, montant, frais]);

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm space-y-4">
        <h2 className="font-semibold text-ink">Paramètres de la simulation</h2>

        <div className="space-y-1.5">
          <Label>Société</Label>
          <Select value={ticker} onValueChange={setTicker}>
            <SelectTrigger>
              <SelectValue placeholder="Choisir une société" />
            </SelectTrigger>
            <SelectContent>
              {catalogue.map((c) => (
                <SelectItem key={c.ticker} value={c.ticker}>
                  {c.nom} ({c.ticker})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="montant">Montant à investir (FCFA)</Label>
          <Input
            id="montant"
            type="number"
            step="1000"
            value={montant}
            onChange={(e) => setMontant(Number(e.target.value))}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="frais">Frais SGI (%)</Label>
          <Input
            id="frais"
            type="number"
            step="0.1"
            value={frais}
            onChange={(e) => setFrais(Number(e.target.value))}
          />
        </div>

        {company && (
          <p className="text-xs text-ink-muted">
            Cours actuel de {company.nom} : <span className="font-mono font-numeric tabular-nums">{formatFCFA(company.cours)}</span>
          </p>
        )}

        <div className="flex items-start gap-2 rounded-md bg-brand-50 p-3 text-xs text-brand">
          <Info className="h-4 w-4 shrink-0 mt-0.5" />
          <p>
            Simulateur pédagogique. Ceci n&apos;est pas un conseil en investissement — vérifiez
            toujours les conditions réelles auprès de votre SGI avant d&apos;investir.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {result && company ? (
          <>
            <div className="grid grid-cols-2 gap-3">
              <StatCard label="Actions achetables" value={String(result.nbActions)} highlight />
              <StatCard label="Coût total (frais inclus)" value={formatFCFA(result.coutTotal)} />
              <StatCard label="Reliquat non investi" value={formatFCFA(result.reliquat)} />
              <StatCard label="Dividende annuel projeté" value={formatFCFA(result.dividendeAnnuel)} />
            </div>
            <StatCard label="Rendement net projeté" value={formatPourcentage(result.rendementNet)} />

            <div className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm">
              <h2 className="font-semibold text-ink mb-3">
                Projection à dividende constant
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {[1, 3, 5].map((years) => (
                  <StatCard
                    key={years}
                    label={`Sur ${years} an${years > 1 ? "s" : ""}`}
                    value={formatFCFA(result.dividendeAnnuel * years)}
                  />
                ))}
              </div>
              <p className="mt-3 text-xs text-ink-muted">
                Projection simplifiée : elle suppose un dividende constant, sans réinvestissement
                et sans tenir compte de l&apos;évolution du cours. La réalité peut différer
                sensiblement.
              </p>
            </div>
          </>
        ) : (
          <div className="rounded-lg border border-dashed border-surface-border bg-surface-card p-8 text-center text-sm text-ink-muted">
            Choisissez une société et un montant pour voir la simulation.
          </div>
        )}
      </div>
    </div>
  );
}
