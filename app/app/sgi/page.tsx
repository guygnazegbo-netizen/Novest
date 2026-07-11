"use client";

import { useMemo, useState } from "react";
import { Star, ExternalLink } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import { ANNUAIRE_SGI, CRITERES_CHOIX_SGI, ETAPES_OUVERTURE_COMPTE, type SGIEntry } from "@/lib/data/sgi";
import { PAYS_UEMOA } from "@/types";
import { SGIDetailModal } from "@/components/novest/sgi/SGIDetailModal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatPourcentage } from "@/lib/format";

export default function SGIPage() {
  const maSGI = useNovestStore((s) => s.maSGI);
  const setMaSGI = useNovestStore((s) => s.setMaSGI);
  const fraisCourtageDefaut = useNovestStore((s) => s.params.fraisCourtageDefaut);

  const [search, setSearch] = useState("");
  const [pays, setPays] = useState<string>("all");
  const [selectedSGI, setSelectedSGI] = useState<SGIEntry | null>(null);

  const filtered = useMemo(() => {
    return ANNUAIRE_SGI.filter((s) => {
      const matchPays = pays === "all" || s.pays === pays;
      const matchSearch =
        !search.trim() || s.nom.toLowerCase().includes(search.trim().toLowerCase());
      return matchPays && matchSearch;
    });
  }, [search, pays]);

  return (
    <div className="max-w-3xl space-y-8">
      <section className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm">
        <h2 className="font-semibold text-ink mb-3">Ma SGI</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Choisir dans l&apos;annuaire</Label>
            <Select value={maSGI} onValueChange={setMaSGI}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ANNUAIRE_SGI.map((s) => (
                  <SelectItem key={s.nom} value={s.nom}>
                    {s.nom}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sgi-libre">Ou saisie libre</Label>
            <Input id="sgi-libre" value={maSGI} onChange={(e) => setMaSGI(e.target.value)} />
          </div>
        </div>
        <p className="mt-3 text-xs text-ink-muted">
          Frais de courtage par défaut réglés dans Réglages :{" "}
          <span className="font-mono font-numeric font-semibold text-ink">
            {formatPourcentage(fraisCourtageDefaut)}
          </span>
        </p>
      </section>

      <section>
        <h2 className="font-semibold text-ink mb-3">Comment choisir sa SGI</h2>
        <Accordion type="single" collapsible className="rounded-lg border border-surface-border bg-surface-card shadow-sm">
          {CRITERES_CHOIX_SGI.map((c) => (
            <AccordionItem key={c.titre} value={c.titre}>
              <AccordionTrigger className="px-5 text-ink">{c.titre}</AccordionTrigger>
              <AccordionContent className="px-5 text-ink-muted">{c.texte}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section>
        <h2 className="font-semibold text-ink mb-3">Ouvrir un compte titres, étape par étape</h2>
        <ol className="space-y-3">
          {ETAPES_OUVERTURE_COMPTE.map((e, i) => (
            <li key={e.titre} className="flex gap-4 rounded-lg border border-surface-border bg-surface-card p-4 shadow-sm">
              <span className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-action text-ink font-bold font-mono">
                {i + 1}
              </span>
              <div>
                <p className="font-medium text-ink">{e.titre}</p>
                <p className="mt-1 text-sm text-ink-muted">{e.texte}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-3">
          <h2 className="font-semibold text-ink">Annuaire des SGI de l&apos;UEMOA</h2>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mb-3">
          <Input
            placeholder="Rechercher une SGI…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="sm:max-w-xs"
          />
          <Select value={pays} onValueChange={setPays}>
            <SelectTrigger className="sm:w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les pays</SelectItem>
              {Object.entries(PAYS_UEMOA).map(([code, nom]) => (
                <SelectItem key={code} value={code}>
                  {nom}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="rounded-lg border border-surface-border bg-surface-card shadow-sm divide-y divide-surface-border">
          {filtered.map((s) => (
            <div
              key={s.nom}
              onClick={() => setSelectedSGI(s)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedSGI(s);
                }
              }}
              aria-label={`Voir les détails de ${s.nom}`}
              className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset"
            >
              <div>
                <p className="font-medium text-ink flex items-center gap-1.5">
                  {s.nom === maSGI && <Star className="h-3.5 w-3.5 fill-action-700 text-action-700" />}
                  {s.nom}
                </p>
                <p className="text-xs text-ink-muted">
                  {s.ville}, {PAYS_UEMOA[s.pays] ?? s.pays} · {s.rattachement}
                </p>
              </div>
              <span className="text-xs text-brand font-medium shrink-0 ml-3">Voir le détail →</span>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="px-4 py-6 text-sm text-ink-muted text-center">Aucune SGI trouvée.</p>
          )}
        </div>

        <SGIDetailModal
          sgi={selectedSGI}
          isCurrent={selectedSGI?.nom === maSGI}
          onClose={() => setSelectedSGI(null)}
          onSetAsMine={() => {
            if (selectedSGI) setMaSGI(selectedSGI.nom);
            setSelectedSGI(null);
          }}
        />
        <p className="mt-3 text-xs text-ink-muted flex items-center gap-1">
          Liste indicative et non exhaustive. Pour la liste officielle, consultez
          <a href="https://www.amf-umoa.org" target="_blank" rel="noopener noreferrer" className="text-brand underline inline-flex items-center gap-0.5">
            amf-umoa.org <ExternalLink className="h-3 w-3" />
          </a>
          et
          <a href="https://www.brvm.org" target="_blank" rel="noopener noreferrer" className="text-brand underline inline-flex items-center gap-0.5">
            brvm.org <ExternalLink className="h-3 w-3" />
          </a>
        </p>
      </section>
    </div>
  );
}
