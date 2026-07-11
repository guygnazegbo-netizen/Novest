"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Newspaper, RefreshCw } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import { EmptyState } from "@/components/novest/EmptyState";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { NEWS_CATEGORIES, ALL_CATEGORIES_ORDER } from "@/lib/data/newsCategories";
import { NewsTicker } from "@/components/novest/actus/NewsTicker";
import { NewsHeroCard } from "@/components/novest/actus/NewsHeroCard";
import { NewsGridCard } from "@/components/novest/actus/NewsGridCard";
import { NewsHeroSkeleton, NewsGridCardSkeleton } from "@/components/novest/actus/NewsSkeletons";
import type { NewsCategorie } from "@/types";

const PAGE_SIZE = 6;

export function ActusClient() {
  const searchParams = useSearchParams();
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const catalogue = getCatalogue();
  const followed = useNovestStore((s) => s.followed);
  const news = useNovestStore((s) => s.news);
  const addNewsItems = useNovestStore((s) => s.addNewsItems);
  const { toast } = useToast();

  const [filter, setFilter] = useState<string>(searchParams.get("ticker") ?? "all");
  const [categorie, setCategorie] = useState<"all" | NewsCategorie>("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE + 1);

  const filtered = useMemo(() => {
    let list = news;
    if (filter === "marche") list = list.filter((n) => !n.ticker);
    else if (filter !== "all") list = list.filter((n) => n.ticker === filter);
    if (categorie !== "all") list = list.filter((n) => n.categorie === categorie);
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  }, [news, filter, categorie]);

  const [hero, ...rest] = filtered;
  const visibleRest = rest.slice(0, visibleCount - 1);
  const hasMore = rest.length > visibleRest.length;

  async function handleLoad() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          filter === "all" || filter === "marche"
            ? { scope: "global" }
            : { scope: "ticker", ticker: filter }
        ),
      });
      if (!res.ok) throw new Error("Échec du chargement");
      const data = await res.json();
      if (Array.isArray(data.news)) {
        addNewsItems(data.news);
        toast({ title: "Actualités chargées", description: `${data.news.length} nouvelle(s) actualité(s).` });
      }
    } catch {
      setError(
        "Impossible de charger les actualités. Vérifiez que la clé ANTHROPIC_API_KEY est configurée dans .env.local, ou réessayez plus tard."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="-mx-4 md:-mx-8">
      <NewsTicker />

      <div className="px-4 md:px-8 pt-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-full sm:w-64">
              <SelectValue placeholder="Toutes les actualités" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les valeurs</SelectItem>
              <SelectItem value="marche">Marché uniquement</SelectItem>
              {catalogue
                .filter((c) => followed.includes(c.ticker))
                .map((c) => (
                  <SelectItem key={c.ticker} value={c.ticker}>
                    {c.nom} ({c.ticker})
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleLoad} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Charger (IA)
          </Button>
        </div>

        <div className="flex gap-2 flex-wrap mb-6">
          <button
            onClick={() => setCategorie("all")}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
              categorie === "all"
                ? "bg-brand text-white"
                : "bg-surface-card text-ink-muted border border-surface-border hover:border-brand"
            }`}
          >
            Tout
          </button>
          {ALL_CATEGORIES_ORDER.map((key) => {
            const cat = NEWS_CATEGORIES[key];
            const Icon = cat.icon;
            return (
              <button
                key={key}
                onClick={() => setCategorie(key)}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                  categorie === key
                    ? "bg-brand text-white"
                    : "bg-surface-card text-ink-muted border border-surface-border hover:border-brand"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {loading && filtered.length === 0 && (
          <div className="space-y-6">
            <NewsHeroSkeleton />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <NewsGridCardSkeleton key={i} />
              ))}
            </div>
          </div>
        )}

        {!loading && filtered.length === 0 && !error && (
          <EmptyState
            icon={Newspaper}
            title="Aucune actualité pour le moment"
            description="Utilisez « Charger (IA) » pour récupérer les dernières actualités du marché ou d'une valeur suivie."
          />
        )}

        {!loading && filtered.length > 0 && (
          <div className="space-y-6 pb-2">
            <NewsHeroCard item={hero} />
            {visibleRest.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleRest.map((item) => (
                  <NewsGridCard key={item.id} item={item} />
                ))}
              </div>
            )}
            {hasMore && (
              <div className="text-center pt-2">
                <Button variant="outline" onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}>
                  Charger plus d&apos;articles ↓
                </Button>
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="text-center py-8">
            <p className="text-negative mb-3 text-sm">{error}</p>
            <Button variant="action" onClick={handleLoad}>
              Réessayer
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
