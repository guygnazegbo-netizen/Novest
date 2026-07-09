"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SquarePen } from "lucide-react";
import { useNovestStore } from "@/lib/store";
import type { Company } from "@/types";
import { PAYS_UEMOA } from "@/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatFCFA } from "@/lib/format";
import { EditCompanyDialog } from "@/components/novest/catalogue/EditCompanyDialog";

export default function CataloguePage() {
  const getCatalogue = useNovestStore((s) => s.getCatalogue);
  const followAll = useNovestStore((s) => s.followAll);
  const followed = useNovestStore((s) => s.followed);

  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Company | null>(null);

  const catalogue = getCatalogue();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return catalogue;
    return catalogue.filter(
      (c) =>
        c.ticker.toLowerCase().includes(q) ||
        c.nom.toLowerCase().includes(q) ||
        c.secteur.toLowerCase().includes(q)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, catalogue.length]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
          <Input
            placeholder="Rechercher un ticker, un nom, un secteur…"
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button variant="action" onClick={followAll} className="shrink-0">
          Tout suivre
        </Button>
      </div>

      <p className="text-xs text-ink-muted mb-3">
        {filtered.length} société{filtered.length > 1 ? "s" : ""} · {followed.length} suivie
        {followed.length > 1 ? "s" : ""}
      </p>

      <div className="rounded-lg border border-surface-border bg-surface-card shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="border-b border-surface-border text-left text-xs text-ink-muted">
              <th className="px-4 py-3 font-medium">Société</th>
              <th className="px-4 py-3 font-medium">Secteur / Pays</th>
              <th className="px-4 py-3 font-medium text-right">Cours</th>
              <th className="px-4 py-3 font-medium text-right">Dividende</th>
              <th className="px-4 py-3 font-medium text-right">Exercice</th>
              <th className="px-4 py-3 font-medium text-center">Suivie</th>
              <th className="px-4 py-3 font-medium text-center">Éditer</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.ticker} className="border-b border-surface-border last:border-0 hover:bg-surface/60">
                <td className="px-4 py-3">
                  <Link href={`/app/action/${c.ticker}`} className="font-medium text-ink hover:text-brand transition-colors">
                    {c.nom}
                  </Link>
                  <p className="text-xs text-ink-muted">{c.ticker}</p>
                </td>
                <td className="px-4 py-3 text-ink-muted">
                  {c.secteur} · {PAYS_UEMOA[c.pays] ?? c.pays}
                </td>
                <td className="px-4 py-3 text-right font-mono font-numeric tabular-nums">
                  {formatFCFA(c.cours)}
                </td>
                <td className="px-4 py-3 text-right font-mono font-numeric tabular-nums">
                  {c.dividendeNet > 0 ? formatFCFA(c.dividendeNet) : "—"}
                </td>
                <td className="px-4 py-3 text-right text-ink-muted">{c.exerciceDividende}</td>
                <td className="px-4 py-3 text-center">
                  {followed.includes(c.ticker) && (
                    <span className="text-xs text-brand font-medium">Oui</span>
                  )}
                </td>
                <td className="px-4 py-3 text-center">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditing(c)} aria-label={`Modifier ${c.nom}`}>
                    <SquarePen className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditCompanyDialog
        company={editing}
        open={editing !== null}
        onOpenChange={(open) => !open && setEditing(null)}
      />
    </div>
  );
}
