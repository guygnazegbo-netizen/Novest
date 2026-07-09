import {
  Activity,
  Wallet,
  Calculator,
  CalendarDays,
  LineChart,
  Newspaper,
  GraduationCap,
  Landmark,
} from "lucide-react";
import { Reveal } from "@/components/novest/landing/Reveal";

const FEATURES = [
  {
    icon: Activity,
    title: "Signaux tricolores",
    text: "Un code couleur simple (vert/orange/rouge) pour chaque valeur suivie, basé sur des critères objectifs.",
  },
  {
    icon: Wallet,
    title: "Portefeuille réel",
    text: "PRU calculé automatiquement, plus-value latente et dividendes reçus, ligne par ligne.",
  },
  {
    icon: Calculator,
    title: "Simulateur d'achat",
    text: "Testez un montant avant d'investir : actions achetables, frais, dividende projeté.",
  },
  {
    icon: CalendarDays,
    title: "Calendrier des dividendes",
    text: "Visualisez les mois de détachement à venir et ce que vous toucherez.",
  },
  {
    icon: LineChart,
    title: "Fiche action interactive",
    text: "Un graphique de cours dynamique avec votre PRU, la tendance et les points clés.",
  },
  {
    icon: Newspaper,
    title: "Actualités IA",
    text: "Les nouvelles du marché et de vos valeurs, résumées en deux phrases.",
  },
  {
    icon: GraduationCap,
    title: "Apprendre",
    text: "Un glossaire, cinq règles d'or et une checklist pour investir sans se faire piéger.",
  },
  {
    icon: Landmark,
    title: "Annuaire SGI",
    text: "Comparez les sociétés de gestion et d'intermédiation avant d'ouvrir un compte.",
  },
];

export function Features() {
  return (
    <section id="fonctionnalites" className="bg-surface py-20">
      <div className="container">
        <Reveal>
          <h2 className="text-3xl font-bold text-brand text-center">
            Tout ce qu&apos;il faut pour décider, au même endroit
          </h2>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="h-full rounded-lg bg-surface-card border border-surface-border p-5 shadow-sm">
                <f.icon className="h-6 w-6 text-brand" />
                <h3 className="mt-3 font-semibold text-ink">{f.title}</h3>
                <p className="mt-1.5 text-sm text-ink-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
