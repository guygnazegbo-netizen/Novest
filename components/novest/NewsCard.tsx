"use client";

import { NotebookPen } from "lucide-react";
import type { NewsItem } from "@/types";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { useNovestStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const IMPACT_STYLES: Record<NewsItem["impact"], string> = {
  "+": "bg-positive/10 text-positive",
  "=": "bg-ink/5 text-ink-muted",
  "-": "bg-negative/10 text-negative",
};

const IMPACT_LABELS: Record<NewsItem["impact"], string> = {
  "+": "Positif",
  "=": "Neutre",
  "-": "Négatif",
};

export function NewsCard({ item }: { item: NewsItem }) {
  const addFait = useNovestStore((s) => s.addFait);
  const { toast } = useToast();

  function handleAddToJournal() {
    addFait({
      date: item.date,
      ticker: item.ticker,
      texte: `${item.titre} — ${item.resume}`,
      impact: item.impact,
    });
    toast({ title: "Ajouté au journal des faits" });
  }

  return (
    <div className="rounded-lg border border-surface-border bg-surface-card p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <span>{formatDate(item.date)}</span>
          <span>·</span>
          <span>{item.ticker ?? "Marché"}</span>
        </div>
        <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", IMPACT_STYLES[item.impact])}>
          {IMPACT_LABELS[item.impact]}
        </span>
      </div>
      <h3 className="mt-2 font-semibold text-ink text-sm">{item.titre}</h3>
      <p className="mt-1 text-sm text-ink-muted">{item.resume}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-ink-muted">{item.source}</span>
        <Button variant="ghost" size="sm" onClick={handleAddToJournal}>
          <NotebookPen className="h-3.5 w-3.5" />
          Ajouter au journal
        </Button>
      </div>
    </div>
  );
}
