import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { askClaudeWithWebSearch, extractJSON } from "@/lib/ai";

const requestSchema = z.object({
  tickers: z.array(z.string()).min(1).max(48),
});

const updateSchema = z.object({
  ticker: z.string(),
  cours: z.number().positive().optional(),
  dividendeNet: z.number().min(0).optional(),
  exerciceDividende: z.string().optional(),
  tendance6mPct: z.number().optional(),
  moisDetachement: z.number().min(0).max(12).optional(),
});

const responseSchema = z.array(updateSchema);

export async function POST(req: NextRequest) {
  try {
    const body = requestSchema.parse(await req.json());

    const prompt = `Tu es un assistant de recherche financière pour la BRVM (Bourse Régionale des Valeurs Mobilières, Abidjan).
Recherche sur le web (privilégie sikafinance.com, brvm.org, richbourse.com) les informations les plus récentes pour ces tickers BRVM : ${body.tickers.join(", ")}.

Pour CHAQUE ticker, retourne : le cours actuel (FCFA), le dividende net par action le plus récent (FCFA), l'exercice correspondant (ex. "2025"), la tendance du cours sur 6 mois en pourcentage, et le mois de détachement du dividende (1-12, ou 0 si inconnu).

Réponds UNIQUEMENT avec un tableau JSON strict, sans texte autour, au format exact :
[{"ticker": "XXX", "cours": 12345, "dividendeNet": 123.4, "exerciceDividende": "2025", "tendance6mPct": 3.2, "moisDetachement": 7}, ...]

Si une information est introuvable pour un ticker, omets ce champ pour ce ticker plutôt que d'inventer une valeur.`;

    const text = await askClaudeWithWebSearch(prompt);
    const parsed = extractJSON(text);
    const updates = responseSchema.parse(parsed);

    return NextResponse.json({ updates });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur inconnue";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
