"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { APP_NAV_ITEMS } from "@/lib/nav";
import { RefreshButton } from "@/components/novest/app/RefreshButton";
import { Button } from "@/components/ui/button";

export function AppHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const navMatch = APP_NAV_ITEMS.find(
    (item) => pathname === item.href || pathname.startsWith(item.href + "/")
  );
  const isTickerPage = pathname.startsWith("/app/action/");
  const title = isTickerPage
    ? decodeURIComponent(pathname.split("/").pop() ?? "")
    : navMatch?.label ?? "Novest";

  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur border-b border-surface-border">
      <div className="flex items-center justify-between px-4 md:px-8 h-14">
        <div className="flex items-center gap-3">
          {isTickerPage && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
              aria-label="Retour"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
          <h1 className="font-semibold text-ink">{title}</h1>
        </div>
        <RefreshButton />
      </div>
    </header>
  );
}
