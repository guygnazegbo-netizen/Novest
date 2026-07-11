export type Impact = "+" | "=" | "-";
export type CroissanceResultat = "oui" | "non" | "?";
export type Signal = "VERT" | "ORANGE" | "ROUGE";
export type TransactionType = "achat" | "vente";

export interface Company {
  ticker: string;
  nom: string;
  secteur: string;
  pays: string; // code pays UEMOA : CI, SN, BF, TG, BJ, ML, NE
  cours: number; // FCFA
  tendance6mPct: number;
  dividendeNet: number; // FCFA net par action
  exerciceDividende: string;
  croissanceResultat: CroissanceResultat;
  moisDetachement: number; // 1-12, 0 = inconnu
}

export interface PricePoint {
  date: string; // AAAA-MM-JJ
  cours: number;
}

export interface Transaction {
  id: string;
  ticker: string;
  type: TransactionType;
  date: string;
  qty: number;
  price: number;
  frais: number;
}

export interface DividendeRecu {
  id: string;
  ticker: string;
  date: string;
  montantParAction: number;
  qty: number;
}

export interface FaitGenerateur {
  id: string;
  date: string;
  ticker?: string;
  texte: string;
  impact: Impact;
}

export interface JournalNeoEntry {
  id: string;
  date: string;
  texte: string;
}

export type NewsCategorie =
  | "marche"
  | "economie"
  | "societes"
  | "dividendes"
  | "reglementation";

export interface NewsItem {
  id: string;
  date: string;
  titre: string;
  resume: string;
  ticker?: string;
  impact: Impact;
  source: string;
  categorie?: NewsCategorie;
  url?: string;
}

export interface SignalParams {
  seuilRendement: number;
  seuilTendance: number;
  fraisCourtageDefaut: number;
}

export interface Position {
  ticker: string;
  qty: number;
  pru: number;
  cost: number;
  coursActuel: number;
  valeur: number;
  plusValue: number;
  plusValuePct: number;
  dividendesRecus: number;
}

export interface PortfolioSummary {
  valeurActuelle: number;
  investi: number;
  plusValue: number;
  plusValuePct: number;
  dividendesRecus: number;
}

export const SECTEURS = [
  "Télécoms",
  "Finances",
  "Services publics",
  "Distribution",
  "Autres",
  "Conso. de base",
  "Industrie",
  "Agriculture",
  "Transport",
  "BTP",
] as const;

export const PAYS_UEMOA: Record<string, string> = {
  CI: "Côte d'Ivoire",
  SN: "Sénégal",
  BF: "Burkina Faso",
  TG: "Togo",
  BJ: "Bénin",
  ML: "Mali",
  NE: "Niger",
};

export const MOIS_LABELS = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];
