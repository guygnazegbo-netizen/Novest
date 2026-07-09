import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/novest/landing/Reveal";
import { Button } from "@/components/ui/button";

const TERMS = [
  {
    q: "Rendement",
    a: "Ce que le dividende représente par rapport au prix. Dividende 1 740 F ÷ cours 29 995 F ≈ 5,8 %. À comparer : un DAT bancaire rapporte souvent 4-6 %.",
  },
  {
    q: "PRU (Prix de Revient Unitaire)",
    a: "Le prix moyen que VOUS avez payé par action, frais inclus. Si le cours actuel dépasse votre PRU, vous êtes en plus-value.",
  },
  {
    q: "Détachement du dividende",
    a: "Le jour où le droit au dividende se sépare de l'action. Il faut détenir l'action AVANT cette date pour toucher le dividende.",
  },
];

export function LearnPreview() {
  return (
    <section className="bg-surface py-20">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <h2 className="text-3xl font-bold text-brand">
            Pas besoin d&apos;être un expert pour commencer
          </h2>
          <p className="mt-4 text-ink-muted max-w-md">
            Novest explique chaque terme et chaque calcul en langage simple, avec des exemples
            chiffrés en FCFA. Le glossaire complet compte 15 termes essentiels.
          </p>
          <Button asChild variant="outline" className="mt-6">
            <Link href="/app/apprendre">Voir tout le glossaire</Link>
          </Button>
        </Reveal>

        <Reveal delay={100}>
          <Accordion type="single" collapsible className="bg-surface-card rounded-lg border border-surface-border shadow-sm">
            {TERMS.map((t) => (
              <AccordionItem key={t.q} value={t.q}>
                <AccordionTrigger className="px-5 text-ink">{t.q}</AccordionTrigger>
                <AccordionContent className="px-5 text-ink-muted">{t.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
