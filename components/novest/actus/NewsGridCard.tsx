"use client";

import { ExternalLink, NotebookPen } from "lucide-react";
import type { NewsItem } from "@/types";
import { formatDate } from "@/lib/format";
import { useNovestStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { NewsCategoryBadge } from "@/components/novest/actus/NewsCategoryBadge";
import { NewsPlaceholderVisual } from "@/components/novest/actus/NewsPlaceholderVisual";

const IMPACT_DOT: Record<NewsItem["impact"], string> = {
  "+": "bg-positive",
  "=": "bg-ink-muted",
  "-": "bg-negative",
};

export function NewsGridCard({ item }: { item: NewsItem }) {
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
    <article className="group flex flex-col rounded-xl overflow-hidden border border-surface-border bg-surface-card shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
      <div className="relative h-32">
        <NewsPlaceholderVisual categorie={item.categorie} className="absolute inset-0 h-full w-full" />
        <NewsCategoryBadge categorie={item.categorie} className="absolute top-3 left-3 shadow-sm" />
        <span
          className={`absolute top-3 right-3 h-2.5 w-2.5 rounded-full ${IMPACT_DOT[item.impact]}`}
          title={item.impact === "+" ? "Impact positif" : item.impact === "-" ? "Impact négatif" : "Impact neutre"}
        />
      </div>

      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-center gap-2 text-xs text-ink-muted mb-2">
          <span className="font-medium text-ink-muted">{item.source}</span>
          <span>·</span>
          <time>{formatDate(item.date)}</time>
          {item.ticker && (
            <>
              <span>·</span>
              <span className="font-mono font-numeric">{item.ticker}</span>
            </>
          )}
        </div>

        <h3 className="text-ink font-bold text-sm leading-snug line-clamp-2 mb-2 group-hover:text-brand transition-colors">
          {item.titre}
        </h3>
        <p className="text-ink-muted text-xs line-clamp-2 flex-1 mb-3">{item.resume}</p>

        <div className="flex items-center justify-between pt-3 border-t border-surface-border">
          {item.url ? (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              Lire <ExternalLink className="h-3 w-3" />
            </a>
          ) : (
            <span />
          )}
          <Button variant="ghost" size="sm" onClick={handleAddToJournal}>
            <NotebookPen className="h-3.5 w-3.5" />
            Journal
          </Button>
        </div>
      </div>
    </article>
  );
}
