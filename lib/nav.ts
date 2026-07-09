import {
  Activity,
  Wallet,
  BarChart3,
  CalendarDays,
  Newspaper,
  Calculator,
  Building2,
  GraduationCap,
  Landmark,
  NotebookPen,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const APP_NAV_ITEMS: NavItem[] = [
  { href: "/app/signaux", label: "Signaux", icon: Activity },
  { href: "/app/portefeuille", label: "Portefeuille", icon: Wallet },
  { href: "/app/classement", label: "Classement", icon: BarChart3 },
  { href: "/app/dividendes", label: "Dividendes", icon: CalendarDays },
  { href: "/app/actus", label: "Actus", icon: Newspaper },
  { href: "/app/simulateur", label: "Simulateur", icon: Calculator },
  { href: "/app/catalogue", label: "Catalogue", icon: Building2 },
  { href: "/app/apprendre", label: "Apprendre", icon: GraduationCap },
  { href: "/app/sgi", label: "SGI", icon: Landmark },
  { href: "/app/journal", label: "Journal", icon: NotebookPen },
  { href: "/app/reglages", label: "Réglages", icon: Settings },
];
