"use client";

import { useMemo } from "react";
import { Radar } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import { SignalCard } from "@/components/novest/SignalCard";
import { EmptyState } from "@/components/novest/EmptyState";

export default function SignauxPage() {
  const followed = useNovestStore((s) => s.followed);
  const params = useNovestStore((s) => s.params);
  const priceHistory = useNovestStore((s) => s.priceHistory);
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const toggleFollow = useNovestStore((s) => s.toggleFollow);

  const companies = useMemo(() => {
    const catalogue = getCatalogue();
    return catalogue.filter((c) => followed.includes(c.ticker));
  }, [followed, getCatalogue]);

  if (companies.length === 0) {
    return (
      <EmptyState
        icon={Radar}
        title="Aucune valeur suivie pour le moment"
        description="Ajoutez des sociétés depuis le catalogue pour voir apparaître ici leurs signaux, leur cours et leurs dividendes."
        actionHref="/app/catalogue"
        actionLabel="Parcourir le catalogue"
      />
    );
  }

  return (
    <div>
      <p className="text-sm text-ink-muted mb-4">
        {companies.length} valeur{companies.length > 1 ? "s" : ""} suivie
        {companies.length > 1 ? "s" : ""}
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {companies.map((company) => (
          <SignalCard
            key={company.ticker}
            company={company}
            params={params}
            history={priceHistory[company.ticker] ?? []}
            onUnfollow={() => toggleFollow(company.ticker)}
          />
        ))}
      </div>
    </div>
  );
}
