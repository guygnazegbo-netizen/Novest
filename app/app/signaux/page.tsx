"use client";

import { useMemo, useState } from "react";
import { Radar } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import { SignalCard } from "@/components/novest/SignalCard";
import { EmptyState } from "@/components/novest/EmptyState";
import { SignauxSearch, normalise } from "@/components/novest/SignauxSearch";

export default function SignauxPage() {
  const followed = useNovestStore((s) => s.followed);
  const params = useNovestStore((s) => s.params);
  const priceHistory = useNovestStore((s) => s.priceHistory);
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const toggleFollow = useNovestStore((s) => s.toggleFollow);

  const [searchQuery, setSearchQuery] = useState("");

  const companies = useMemo(() => {
    const catalogue = getCatalogue();
    return catalogue.filter((c) => followed.includes(c.ticker));
  }, [followed, getCatalogue]);

  const filteredCompanies = useMemo(() => {
    const query = normalise(searchQuery.trim());
    if (!query) return companies;
    return companies.filter(
      (c) => normalise(c.nom).includes(query) || normalise(c.ticker).includes(query)
    );
  }, [companies, searchQuery]);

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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <p className="text-sm text-ink-muted">
          {companies.length} valeur{companies.length > 1 ? "s" : ""} suivie
          {companies.length > 1 ? "s" : ""}
        </p>
        <SignauxSearch value={searchQuery} onChange={setSearchQuery} />
      </div>

      {filteredCompanies.length === 0 ? (
        <p className="text-center text-ink-muted mt-8">
          Aucune action trouvée pour « {searchQuery} »
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCompanies.map((company) => (
            <SignalCard
              key={company.ticker}
              company={company}
              params={params}
              history={priceHistory[company.ticker] ?? []}
              onUnfollow={() => toggleFollow(company.ticker)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
