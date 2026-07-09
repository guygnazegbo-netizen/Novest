"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNovestStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { todayISO } from "@/lib/format";

export function RefreshButton({ className }: { className?: string }) {
  const [loading, setLoading] = useState(false);
  const followed = useNovestStore((s) => s.followed);
  const updateCompany = useNovestStore((s) => s.updateCompany);
  const setLastRefreshAt = useNovestStore((s) => s.setLastRefreshAt);
  const { toast } = useToast();

  async function handleRefresh() {
    if (followed.length === 0) {
      toast({
        title: "Aucune valeur suivie",
        description: "Ajoutez des valeurs depuis le Catalogue avant d'actualiser.",
      });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tickers: followed }),
      });
      if (!res.ok) throw new Error("Échec de l'actualisation");
      const data = await res.json();
      for (const item of data.updates ?? []) {
        const { ticker, ...patch } = item;
        updateCompany(ticker, patch);
      }
      setLastRefreshAt(todayISO());
      toast({ title: "Actualisation terminée", description: `${data.updates?.length ?? 0} valeur(s) mise(s) à jour.` });
    } catch {
      toast({
        title: "Actualisation impossible",
        description:
          "Vérifiez que la clé ANTHROPIC_API_KEY est configurée dans .env.local, ou réessayez plus tard.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleRefresh}
      disabled={loading}
      className={className}
    >
      <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
      Actualiser (IA)
    </Button>
  );
}
