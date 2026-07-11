import { Newspaper } from "lucide-react";
import type { NewsCategorie } from "@/types";
import { NEWS_CATEGORIES } from "@/lib/data/newsCategories";
import { cn } from "@/lib/utils";

/**
 * Bloc visuel décoratif (dégradé + icône) à la place d'une photo — aucune image
 * réelle n'est disponible dans les données, on n'invente pas d'URL externe.
 */
export function NewsPlaceholderVisual({
  categorie,
  className,
  iconClassName,
}: {
  categorie?: NewsCategorie;
  className?: string;
  iconClassName?: string;
}) {
  const config = categorie ? NEWS_CATEGORIES[categorie] : undefined;
  const Icon = config?.icon ?? Newspaper;

  return (
    <div
      className={cn(
        "flex items-center justify-center bg-gradient-to-br",
        config?.gradientClass ?? "from-brand to-brand-700",
        className
      )}
    >
      <Icon className={cn("text-white/25", iconClassName ?? "h-10 w-10")} />
    </div>
  );
}
