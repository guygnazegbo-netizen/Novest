"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Wallet,
  Calculator,
  CalendarDays,
  LineChart,
  Newspaper,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const FEATURES_MENU_ITEMS = [
  {
    icon: Activity,
    title: "Signaux tricolores",
    description: "Code couleur vert/orange/rouge par action",
    href: "/app/signaux",
  },
  {
    icon: Wallet,
    title: "Portefeuille réel",
    description: "PRU auto, plus-value latente, dividendes",
    href: "/app/portefeuille",
  },
  {
    icon: Calculator,
    title: "Simulateur d'achat",
    description: "Tester un achat avant d'investir",
    href: "/app/simulateur",
  },
  {
    icon: CalendarDays,
    title: "Calendrier des dividendes",
    description: "Mois de détachement et montants à venir",
    href: "/app/dividendes",
  },
  {
    icon: LineChart,
    title: "Fiche action interactive",
    description: "Graphique de cours + PRU + tendance",
    href: "/app/catalogue",
  },
  {
    icon: Newspaper,
    title: "Actualités IA",
    description: "News marché résumées en 2 phrases",
    href: "/app/actus",
  },
];

export function FeaturesMenu() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 text-sm text-white/80 hover:text-white transition-colors"
      >
        Fonctionnalités
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Fonctionnalités Novest"
          className="animate-fade-in absolute left-1/2 top-full mt-3 w-[560px] -translate-x-1/2 grid grid-cols-2 gap-1 rounded-lg border border-surface-border bg-surface-card p-3 shadow-xl"
          style={{ animationDuration: "150ms" }}
        >
          {FEATURES_MENU_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex gap-3 rounded-md p-3 hover:bg-surface transition-colors"
            >
              <item.icon className="h-5 w-5 text-brand shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-ink">{item.title}</p>
                <p className="text-xs text-ink-muted">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
