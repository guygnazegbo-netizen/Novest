"use client";

import { ExternalLink, NotebookPen } from "lucide-react";
import type { NewsItem } from "@/types";
import { formatDate } from "@/lib/format";
import { useNovestStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { NewsCategoryBadge } from "@/components/novest/actus/NewsCategoryBadge";
import { NewsPlaceholderVisual } from "@/components/novest/actus/NewsPlaceholderVisual";

export function NewsHeroCard({ item }: { item: NewsItem }) {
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
    <div className="relative w-full h-[320px] md:h-[400px] rounded-2xl overflow-hidden group">
      <NewsPlaceholderVisual
        categorie={item.categorie}
        className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
        iconClassName="h-24 w-24"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <NewsCategoryBadge categorie={item.categorie} />
          <span className="text-white/60 text-xs">{item.source}</span>
          <span className="text-white/40 text-xs">·</span>
          <span className="text-white/40 text-xs">{formatDate(item.date)}</span>
          {item.ticker && (
            <>
              <span className="text-white/40 text-xs">·</span>
              <span className="text-white/60 text-xs font-mono font-numeric">{item.ticker}</span>
            </>
          )}
        </div>

        <h2 className="text-white text-xl md:text-3xl font-black leading-tight mb-2 line-clamp-2">
          {item.titre}
        </h2>
        <p className="text-white/70 text-sm line-clamp-2 mb-4 max-w-2xl">{item.resume}</p>

        <div className="flex flex-wrap gap-3">
          {item.url && (
            <Button asChild variant="action">
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                Lire l&apos;article <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          )}
          <Button
            variant="outline"
            className="border-white/40 text-white hover:bg-white/10"
            onClick={handleAddToJournal}
          >
            <NotebookPen className="h-3.5 w-3.5" />
            Ajouter au journal
          </Button>
        </div>
      </div>
    </div>
  );
}
