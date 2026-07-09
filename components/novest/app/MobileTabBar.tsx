"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_NAV_ITEMS } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden sticky top-0 z-40 w-full min-w-0 bg-brand overflow-x-auto scrollbar-none border-b border-brand-700">
      <div className="flex gap-1 px-2 py-2 min-w-max">
        {APP_NAV_ITEMS.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/app/signaux" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs whitespace-nowrap transition-colors",
                active
                  ? "bg-action text-ink font-semibold"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
