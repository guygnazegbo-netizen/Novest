export function NewsHeroSkeleton() {
  return <div className="w-full h-[320px] md:h-[400px] rounded-2xl bg-surface-border animate-pulse" />;
}

export function NewsGridCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden border border-surface-border bg-surface-card">
      <div className="h-32 bg-surface-border animate-pulse" />
      <div className="p-4 space-y-2">
        <div className="h-3 bg-surface-border rounded animate-pulse w-1/3" />
        <div className="h-4 bg-surface-border rounded animate-pulse w-full" />
        <div className="h-4 bg-surface-border rounded animate-pulse w-4/5" />
        <div className="h-3 bg-surface-border rounded animate-pulse w-2/3" />
      </div>
    </div>
  );
}
