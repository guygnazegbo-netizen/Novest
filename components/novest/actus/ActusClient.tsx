"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Newspaper, RefreshCw } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import { NewsCard } from "@/components/novest/NewsCard";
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

export function ActusClient() {
  const searchParams = useSearchParams();
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const catalogue = getCatalogue();
  const followed = useNovestStore((s) => s.followed);
  const news = useNovestStore((s) => s.news);
  const addNewsItems = useNovestStore((s) => s.addNewsItems);
  const { toast } = useToast();

  const [filter, setFilter] = useState<string>(searchParams.get("ticker") ?? "all");
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(() => {
    let list = news;
    if (filter === "marche") list = list.filter((n) => !n.ticker);
    else if (filter !== "all") list = list.filter((n) => n.ticker === filter);
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  }, [news, filter]);

  async function handleLoad() {
    setLoading(true);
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
      toast({
        title: "Chargement impossible",
        description:
          "Vérifiez que la clé ANTHROPIC_API_KEY est configurée dans .env.local, ou réessayez plus tard.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue placeholder="Toutes les actualités" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les actualités</SelectItem>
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

      {filtered.length === 0 ? (
        <EmptyState
          icon={Newspaper}
          title="Aucune actualité pour le moment"
          description="Utilisez « Charger (IA) » pour récupérer les dernières actualités du marché ou d'une valeur suivie."
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
