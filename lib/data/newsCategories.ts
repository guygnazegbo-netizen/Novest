import { TrendingUp, Globe, Building2, Coins, Scale, type LucideIcon } from "lucide-react";
import type { NewsCategorie } from "@/types";

export interface CategorieConfig {
  label: string;
  icon: LucideIcon;
  badgeClass: string;
  gradientClass: string;
}

export const NEWS_CATEGORIES: Record<NewsCategorie, CategorieConfig> = {
  marche: {
    label: "Marché BRVM",
    icon: TrendingUp,
    badgeClass: "bg-brand/10 text-brand",
    gradientClass: "from-brand to-brand-700",
  },
  economie: {
    label: "Économie UEMOA",
    icon: Globe,
    badgeClass: "bg-positive/10 text-positive",
    gradientClass: "from-positive to-emerald-700",
  },
  societes: {
    label: "Sociétés",
    icon: Building2,
    badgeClass: "bg-warning/10 text-warning",
    gradientClass: "from-warning to-amber-700",
  },
  dividendes: {
    label: "Dividendes",
    icon: Coins,
    badgeClass: "bg-action-50 text-action-700",
    gradientClass: "from-action to-action-hover",
  },
  reglementation: {
    label: "Réglementation",
    icon: Scale,
    badgeClass: "bg-ink/10 text-ink",
    gradientClass: "from-ink to-slate-700",
  },
};

export const ALL_CATEGORIES_ORDER: NewsCategorie[] = [
  "marche",
  "economie",
  "societes",
  "dividendes",
  "reglementation",
];
