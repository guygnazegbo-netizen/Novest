import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { askClaudeWithWebSearch, extractJSON } from "@/lib/ai";

const requestSchema = z.discriminatedUnion("scope", [
  z.object({ scope: z.literal("global") }),
  z.object({ scope: z.literal("ticker"), ticker: z.string().min(1) }),
]);

const newsItemSchema = z.object({
  date: z.string(),
  titre: z.string(),
  resume: z.string(),
  ticker: z.string().optional(),
  impact: z.enum(["+", "=", "-"]),
  source: z.string(),
  categorie: z.enum(["marche", "economie", "societes", "dividendes", "reglementation"]).optional(),
  url: z.string().url().optional(),
});

const responseSchema = z.array(newsItemSchema);

export async function POST(req: NextRequest) {
  try {
    const body = requestSchema.parse(await req.json());

    const sujet =
      body.scope === "global"
        ? "l'actualité générale du marché de la BRVM (résultats des sociétés cotées, dividendes annoncés, décisions BCEAO, indices boursiers)"
        : `l'actualité récente de la société cotée à la BRVM dont le ticker est "${body.ticker}"`;

    const prompt = `Tu es un assistant de veille financière pour la BRVM (Bourse Régionale des Valeurs Mobilières, Abidjan).
Recherche sur le web les actualités récentes concernant ${sujet}.

Pour chaque actualité pertinente (3 à 6 maximum), fournis : la date (AAAA-MM-JJ), un titre court, un résumé de 2 phrases maximum en français, le ticker concerné si applicable, l'impact perçu ("+", "=" ou "-"), la source, une catégorie parmi EXACTEMENT "marche" (marché boursier BRVM, cours, indices), "economie" (économie UEMOA, BCEAO, conjoncture), "societes" (vie des sociétés cotées, résultats, gouvernance), "dividendes" (annonces et versements de dividendes) ou "reglementation" (AMF-UMOA, textes réglementaires, décisions officielles), et l'URL de la source si tu la connais avec certitude (sinon omets ce champ, n'invente jamais une URL).

Réponds UNIQUEMENT avec un tableau JSON strict, sans texte autour, au format exact :
[{"date": "2026-07-01", "titre": "...", "resume": "...", "ticker": "SNTS", "impact": "+", "source": "Sika Finance", "categorie": "marche", "url": "https://..."}, ...]

Si aucune actualité fiable n'est trouvée, renvoie un tableau vide [].`;

    const text = await askClaudeWithWebSearch(prompt);
    const parsed = extractJSON(text);
    const news = responseSchema.parse(parsed);

    return NextResponse.json({ news });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur inconnue";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
