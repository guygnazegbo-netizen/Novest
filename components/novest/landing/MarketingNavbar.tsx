"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, ChevronRight } from "lucide-react";
import { Logo } from "@/components/novest/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { FeaturesMenu, FEATURES_MENU_ITEMS } from "@/components/novest/landing/FeaturesMenu";

const TOP_LEVEL_LINKS = [
  { href: "/app/apprendre", label: "Apprendre" },
  { href: "/app/sgi", label: "Annuaire SGI" },
];

export function MarketingNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-brand transition-shadow ${
        scrolled ? "shadow-lg shadow-brand-900/20" : ""
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" aria-label="Novest — accueil">
          <Logo variant="light" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <FeaturesMenu />
          {TOP_LEVEL_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/80 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild variant="action">
            <Link href="/app/signaux">Ouvrir mon dashboard</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <button
              className="md:hidden text-white p-2 -mr-2"
              aria-label="Ouvrir le menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-brand border-brand-700 text-white w-80 overflow-y-auto">
            <div className="mt-8 flex flex-col gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-white/50 mb-2">
                  Fonctionnalités
                </p>
                <div className="flex flex-col">
                  {FEATURES_MENU_ITEMS.map((item) => (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className="flex items-center gap-3 py-2.5 text-white/90 hover:text-white transition-colors"
                      >
                        <item.icon className="h-4 w-4 shrink-0 text-white/60" />
                        <span className="text-base">{item.title}</span>
                        <ChevronRight className="h-4 w-4 ml-auto text-white/30" />
                      </Link>
                    </SheetClose>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 flex flex-col gap-4">
                {TOP_LEVEL_LINKS.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link href={link.href} className="text-lg text-white/90">
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </div>

              <SheetClose asChild>
                <Button asChild variant="action" className="mt-2">
                  <Link href="/app/signaux">Ouvrir mon dashboard</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
