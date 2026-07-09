"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import { todayISO, formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Impact } from "@/types";
import { cn } from "@/lib/utils";

const IMPACT_STYLES: Record<Impact, string> = {
  "+": "bg-positive/10 text-positive",
  "=": "bg-ink/5 text-ink-muted",
  "-": "bg-negative/10 text-negative",
};

export default function JournalPage() {
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const catalogue = getCatalogue();
  const faits = useNovestStore((s) => s.faits);
  const addFait = useNovestStore((s) => s.addFait);
  const removeFait = useNovestStore((s) => s.removeFait);
  const journalNeo = useNovestStore((s) => s.journalNeo);
  const addJournalNeo = useNovestStore((s) => s.addJournalNeo);
  const removeJournalNeo = useNovestStore((s) => s.removeJournalNeo);

  const [date, setDate] = useState(todayISO());
  const [ticker, setTicker] = useState<string>("none");
  const [impact, setImpact] = useState<Impact>("=");
  const [texte, setTexte] = useState("");

  const [neoTexte, setNeoTexte] = useState("");

  function handleAddFait() {
    if (!texte.trim()) return;
    addFait({ date, ticker: ticker === "none" ? undefined : ticker, impact, texte: texte.trim() });
    setTexte("");
  }

  function handleAddNeo() {
    if (!neoTexte.trim()) return;
    addJournalNeo(neoTexte.trim());
    setNeoTexte("");
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <section>
        <h2 className="font-semibold text-ink mb-3">Faits générateurs</h2>
        <div className="rounded-lg border border-surface-border bg-surface-card p-4 shadow-sm space-y-3 mb-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="fait-date">Date</Label>
              <Input id="fait-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Société (optionnel)</Label>
              <Select value={ticker} onValueChange={setTicker}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Aucune</SelectItem>
                  {catalogue.map((c) => (
                    <SelectItem key={c.ticker} value={c.ticker}>
                      {c.nom} ({c.ticker})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Impact</Label>
            <Select value={impact} onValueChange={(v) => setImpact(v as Impact)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="+">Positif</SelectItem>
                <SelectItem value="=">Neutre</SelectItem>
                <SelectItem value="-">Négatif</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="fait-texte">Description</Label>
            <Textarea
              id="fait-texte"
              value={texte}
              onChange={(e) => setTexte(e.target.value)}
              placeholder="Quel fait avez-vous observé ?"
              rows={3}
            />
          </div>
          <Button variant="action" onClick={handleAddFait} className="w-full">
            Ajouter au journal
          </Button>
        </div>

        <div className="space-y-2">
          {[...faits].sort((a, b) => b.date.localeCompare(a.date)).map((f) => (
            <div key={f.id} className="rounded-lg border border-surface-border bg-surface-card p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <span>{formatDate(f.date)}</span>
                  {f.ticker && (
                    <>
                      <span>·</span>
                      <span>{f.ticker}</span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", IMPACT_STYLES[f.impact])}>
                    {f.impact === "+" ? "Positif" : f.impact === "-" ? "Négatif" : "Neutre"}
                  </span>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => removeFait(f.id)} aria-label="Supprimer">
                    <Trash2 className="h-3.5 w-3.5 text-negative" />
                  </Button>
                </div>
              </div>
              <p className="mt-2 text-sm text-ink">{f.texte}</p>
            </div>
          ))}
          {faits.length === 0 && (
            <p className="text-sm text-ink-muted">Aucun fait enregistré pour le moment.</p>
          )}
        </div>
      </section>

      <section>
        <h2 className="font-semibold text-ink mb-3">Journal &laquo; Neo &raquo; — discipline &amp; émotions</h2>
        <div className="rounded-lg border border-surface-border bg-surface-card p-4 shadow-sm space-y-3 mb-4">
          <Textarea
            value={neoTexte}
            onChange={(e) => setNeoTexte(e.target.value)}
            placeholder="Pourquoi cette décision ? Qu'est-ce que je ressens ? Est-ce le plan ou l'émotion ?"
            rows={4}
          />
          <Button variant="default" onClick={handleAddNeo} className="w-full">
            Consigner
          </Button>
        </div>

        <div className="space-y-2">
          {journalNeo.map((n) => (
            <div key={n.id} className="rounded-lg border border-surface-border bg-surface-card p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs text-ink-muted">{formatDate(n.date)}</span>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => removeJournalNeo(n.id)} aria-label="Supprimer">
                  <Trash2 className="h-3.5 w-3.5 text-negative" />
                </Button>
              </div>
              <p className="mt-2 text-sm text-ink italic">{n.texte}</p>
            </div>
          ))}
          {journalNeo.length === 0 && (
            <p className="text-sm text-ink-muted">Aucune note enregistrée pour le moment.</p>
          )}
        </div>
      </section>
    </div>
  );
}
