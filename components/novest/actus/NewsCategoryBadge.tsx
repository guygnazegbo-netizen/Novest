import { Newspaper } from "lucide-react";
import type { NewsCategorie } from "@/types";
import { NEWS_CATEGORIES } from "@/lib/data/newsCategories";
import { cn } from "@/lib/utils";

export function NewsCategoryBadge({
  categorie,
  className,
}: {
  categorie?: NewsCategorie;
  className?: string;
}) {
  const config = categorie ? NEWS_CATEGORIES[categorie] : undefined;
  const Icon = config?.icon ?? Newspaper;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        config?.badgeClass ?? "bg-surface text-ink-muted",
        className
      )}
    >
      <Icon className="h-3 w-3" />
      {config?.label ?? "Actualité"}
    </span>
  );
}
