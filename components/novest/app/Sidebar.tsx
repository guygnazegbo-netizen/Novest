"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/novest/Logo";
import { APP_NAV_ITEMS } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-60 md:shrink-0 md:flex-col bg-brand text-white h-screen sticky top-0">
      <div className="h-16 flex items-center px-5">
        <Link href="/">
          <Logo variant="light" />
        </Link>
      </div>
      <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-0.5">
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
                "relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-white/10 text-white font-medium"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1 bottom-1 w-[3px] rounded-full bg-action" />
              )}
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 text-xs text-white/40">
        Novest v1 — outil pédagogique,
        <br />
        pas un conseil en investissement.
      </div>
    </aside>
  );
}
