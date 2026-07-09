import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { askClaudeWithWebSearch, extractJSON } from "@/lib/ai";

const requestSchema = z.object({
  ticker: z.string().min(1),
});

const pointSchema = z.object({
  date: z.string(),
  cours: z.number().positive(),
});

const responseSchema = z.array(pointSchema);

export async function POST(req: NextRequest) {
  try {
    const body = requestSchema.parse(await req.json());

    const prompt = `Tu es un assistant de recherche financière pour la BRVM (Bourse Régionale des Valeurs Mobilières, Abidjan).
Recherche sur le web (privilégie sikafinance.com, brvm.org, richbourse.com) l'historique des cours de clôture mensuels du ticker BRVM "${body.ticker}" sur les 8 à 12 derniers mois disponibles.

Réponds UNIQUEMENT avec un tableau JSON strict, trié du plus ancien au plus récent, sans texte autour, au format exact :
[{"date": "2025-11-01", "cours": 12345}, ...]

Utilise le premier jour de chaque mois comme date. Si tu ne trouves pas au moins 2 points fiables, renvoie un tableau vide [].`;

    const text = await askClaudeWithWebSearch(prompt);
    const parsed = extractJSON(text);
    const history = responseSchema.parse(parsed);

    return NextResponse.json({ history });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur inconnue";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
