"use client";

import { useState } from "react";
import { useNovestStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { formatDate } from "@/lib/format";
import { useToast } from "@/hooks/use-toast";
import {
  Activity,
  Wallet,
  Calculator,
  Newspaper,
  GraduationCap,
} from "lucide-react";

const MODE_EMPLOI = [
  { icon: GraduationCap, label: "Apprendre", texte: "Comprenez les bases avant d'investir : glossaire, règles d'or, checklist." },
  { icon: Wallet, label: "Catalogue → Portefeuille", texte: "Suivez des valeurs depuis le Catalogue, puis enregistrez vos transactions réelles." },
  { icon: Activity, label: "Fiche action", texte: "Consultez le graphique, le score et vos notes pour chaque société." },
  { icon: Newspaper, label: "Actualiser (IA)", texte: "Rafraîchissez cours, historiques et actualités en un clic." },
  { icon: Calculator, label: "Simulateur", texte: "Testez un montant avant de passer un ordre chez votre SGI." },
];

export default function ReglagesPage() {
  const theme = useNovestStore((s) => s.theme);
  const setTheme = useNovestStore((s) => s.setTheme);
  const params = useNovestStore((s) => s.params);
  const setParams = useNovestStore((s) => s.setParams);
  const lastRefreshAt = useNovestStore((s) => s.lastRefreshAt);
  const resetAll = useNovestStore((s) => s.resetAll);
  const { toast } = useToast();

  const [seuilRendement, setSeuilRendement] = useState(params.seuilRendement);
  const [seuilTendance, setSeuilTendance] = useState(params.seuilTendance);
  const [fraisCourtageDefaut, setFraisCourtageDefaut] = useState(params.fraisCourtageDefaut);

  function handleSaveParams() {
    setParams({ seuilRendement, seuilTendance, fraisCourtageDefaut });
    toast({ title: "Seuils enregistrés" });
  }

  function handleReset() {
    if (window.confirm("Réinitialiser Novest supprimera toutes vos données locales (portefeuille, journal, notes, réglages). Continuer ?")) {
      resetAll();
      toast({ title: "Application réinitialisée" });
    }
  }

  return (
    <div className="max-w-2xl space-y-8">
      <section className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm">
        <h2 className="font-semibold text-ink mb-3">Apparence</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink">Mode sombre</p>
            <p className="text-xs text-ink-muted">Bêta — certains éléments restent optimisés pour le thème clair.</p>
          </div>
          <Switch
            checked={theme === "dark"}
            onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
          />
        </div>
      </section>

      <section className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm">
        <h2 className="font-semibold text-ink mb-3">Seuils de signal</h2>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="seuil-rendement">Rendement minimum (%)</Label>
            <Input
              id="seuil-rendement"
              type="number"
              step="0.1"
              value={seuilRendement}
              onChange={(e) => setSeuilRendement(Number(e.target.value))}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="seuil-tendance">Tendance 6 mois minimum (%)</Label>
            <Input
              id="seuil-tendance"
              type="number"
              step="0.1"
              value={seuilTendance}
              onChange={(e) => setSeuilTendance(Number(e.target.value))}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="frais-defaut">Frais SGI par défaut (%)</Label>
            <Input
              id="frais-defaut"
              type="number"
              step="0.1"
              value={fraisCourtageDefaut}
              onChange={(e) => setFraisCourtageDefaut(Number(e.target.value))}
            />
          </div>
          <Button variant="action" onClick={handleSaveParams}>
            Enregistrer les seuils
          </Button>
        </div>
      </section>

      <section className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm">
        <h2 className="font-semibold text-ink mb-3">Mode d&apos;emploi rapide</h2>
        <ul className="space-y-3">
          {MODE_EMPLOI.map((m) => (
            <li key={m.label} className="flex gap-3">
              <m.icon className="h-4 w-4 text-brand shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-ink">{m.label}</p>
                <p className="text-xs text-ink-muted">{m.texte}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm">
        <h2 className="font-semibold text-ink mb-3">Données</h2>
        <p className="text-sm text-ink-muted mb-4">
          Dernière actualisation IA :{" "}
          <span className="font-medium text-ink">
            {lastRefreshAt ? formatDate(lastRefreshAt) : "jamais"}
          </span>
        </p>
        <Button variant="destructive" onClick={handleReset}>
          Réinitialiser l&apos;application
        </Button>
      </section>
    </div>
  );
}
