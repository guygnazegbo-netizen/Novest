import type { Company, DividendeRecu, Position, PortfolioSummary, Signal, SignalParams, Transaction } from "@/types";

export function rendementOf(company: Company): number {
  if (company.cours <= 0) return 0;
  return (company.dividendeNet / company.cours) * 100;
}

export function scoreOf(company: Company, params: SignalParams): number {
  let score = 0;
  const rendement = rendementOf(company);
  if (rendement >= params.seuilRendement) score++;
  if (company.tendance6mPct >= params.seuilTendance) score++;
  if (company.croissanceResultat === "oui") score++;
  return score;
}

export function signalOf(score: number): Signal {
  return score >= 3 ? "VERT" : score === 2 ? "ORANGE" : "ROUGE";
}

export const SIGNAL_LABELS: Record<Signal, string> = {
  VERT: "Favorable",
  ORANGE: "À surveiller",
  ROUGE: "Prudence",
};

/**
 * Coût moyen pondéré : chaque achat augmente le coût total, chaque vente
 * décrémente le coût au PRU courant (pas de PEPS).
 */
export function computePositions(
  transactions: Transaction[],
  dividendes: DividendeRecu[],
  catalogue: Company[]
): Position[] {
  const byTicker = new Map<string, Transaction[]>();
  for (const t of transactions) {
    const list = byTicker.get(t.ticker) ?? [];
    list.push(t);
    byTicker.set(t.ticker, list);
  }

  const positions: Position[] = [];

  for (const [ticker, txs] of byTicker) {
    const sorted = [...txs].sort((a, b) => a.date.localeCompare(b.date));
    let qty = 0;
    let cost = 0;

    for (const t of sorted) {
      if (t.type === "achat") {
        cost += t.qty * t.price + t.frais;
        qty += t.qty;
      } else {
        const pru = qty > 0 ? cost / qty : 0;
        const soldQty = Math.min(t.qty, qty);
        cost -= soldQty * pru;
        qty -= soldQty;
      }
    }

    if (qty <= 0) continue;

    const company = catalogue.find((c) => c.ticker === ticker);
    const coursActuel = company?.cours ?? 0;
    const pru = cost / qty;
    const valeur = qty * coursActuel;
    const plusValue = valeur - cost;
    const plusValuePct = cost > 0 ? (plusValue / cost) * 100 : 0;
    const dividendesRecus = dividendes
      .filter((d) => d.ticker === ticker)
      .reduce((sum, d) => sum + d.montantParAction * d.qty, 0);

    positions.push({
      ticker,
      qty,
      pru,
      cost,
      coursActuel,
      valeur,
      plusValue,
      plusValuePct,
      dividendesRecus,
    });
  }

  return positions.sort((a, b) => b.valeur - a.valeur);
}

export function computePortfolioSummary(positions: Position[]): PortfolioSummary {
  const valeurActuelle = positions.reduce((s, p) => s + p.valeur, 0);
  const investi = positions.reduce((s, p) => s + p.cost, 0);
  const plusValue = valeurActuelle - investi;
  const plusValuePct = investi > 0 ? (plusValue / investi) * 100 : 0;
  const dividendesRecus = positions.reduce((s, p) => s + p.dividendesRecus, 0);
  return { valeurActuelle, investi, plusValue, plusValuePct, dividendesRecus };
}
