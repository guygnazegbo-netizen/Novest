import Link from "next/link";
import { Check, X } from "lucide-react";
import type { Company, SignalParams } from "@/types";
import { rendementOf } from "@/lib/calculations";
import { formatPourcentage } from "@/lib/format";
import { cn } from "@/lib/utils";

const A_VERIFIER = [
  "La liquidité du titre (volumes échangés récents)",
  "La régularité du dividende sur 3 à 5 ans",
  "L'actualité récente de la société",
  "La part de cette valeur dans votre portefeuille",
];

export function ScoreCriteria({
  company,
  params,
}: {
  company: Company;
  params: SignalParams;
}) {
  const rendement = rendementOf(company);
  const criteres = [
    {
      ok: rendement >= params.seuilRendement,
      label: "Rendement du dividende",
      explication:
        "Ce que l'action vous rapporte chaque année en dividendes, par rapport à son prix.",
    },
    {
      ok: company.tendance6mPct >= params.seuilTendance,
      label: "Tendance du cours sur 6 mois",
      explication: "Le marché achète-t-il ou fuit-il cette valeur ces derniers mois ?",
    },
    {
      ok: company.croissanceResultat === "oui",
      label: "Croissance du résultat",
      explication: "Le bénéfice de l'entreprise progresse-t-il, ce qui sécurise le dividende futur ?",
    },
  ];

  return (
    <div className="rounded-lg border border-surface-border bg-surface-card p-5 shadow-sm">
      <h2 className="font-semibold text-ink">À savoir sur cette action</h2>
      <ul className="mt-3 space-y-3">
        {criteres.map((c) => (
          <li key={c.label} className="flex gap-3">
            <span
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                c.ok ? "bg-positive/10 text-positive" : "bg-negative/10 text-negative"
              )}
            >
              {c.ok ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
            </span>
            <div>
              <p className="text-sm font-medium text-ink">{c.label}</p>
              <p className="text-xs text-ink-muted">{c.explication}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 pt-4 border-t border-surface-border">
        <p className="text-xs font-medium text-ink-muted mb-2">
          À vérifier vous-même avant d&apos;acheter :
        </p>
        <ul className="space-y-1 text-xs text-ink-muted list-disc list-inside">
          {A_VERIFIER.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Link href="/app/apprendre" className="mt-2 inline-block text-xs text-brand underline">
          Voir la checklist complète dans Apprendre
        </Link>
      </div>

      {rendement > 0 && (
        <p className="mt-3 text-xs text-ink-muted">
          Rendement actuel : <span className="font-mono font-numeric tabular-nums">{formatPourcentage(rendement)}</span>
        </p>
      )}
    </div>
  );
}
