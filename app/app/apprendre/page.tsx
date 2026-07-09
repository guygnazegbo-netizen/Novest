import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { GLOSSAIRE, REGLES_OR, CHECKLIST_ACHAT } from "@/lib/data/pedagogie";

export default function ApprendrePage() {
  return (
    <div className="max-w-3xl space-y-8">
      <section>
        <h2 className="font-semibold text-ink mb-3">À savoir avant d&apos;investir</h2>
        <Accordion type="single" collapsible className="rounded-lg border border-surface-border bg-surface-card shadow-sm">
          {GLOSSAIRE.map((item) => (
            <AccordionItem key={item.terme} value={item.terme}>
              <AccordionTrigger className="px-5 text-ink">{item.terme}</AccordionTrigger>
              <AccordionContent className="px-5 text-ink-muted">{item.definition}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section>
        <h2 className="font-semibold text-ink mb-3">Les 5 règles d&apos;or</h2>
        <ol className="space-y-4">
          {REGLES_OR.map((regle, i) => (
            <li key={regle.titre} className="flex gap-4 rounded-lg border border-surface-border bg-surface-card p-4 shadow-sm">
              <span className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-action text-ink font-bold font-mono">
                {i + 1}
              </span>
              <div>
                <p className="font-medium text-ink">{regle.titre}</p>
                <p className="mt-1 text-sm text-ink-muted">{regle.texte}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="font-semibold text-ink mb-1">À vérifier sur une action</h2>
        <p className="text-xs text-ink-muted mb-3">
          Les 3 premiers critères sont évalués automatiquement sur chaque fiche action.
        </p>
        <Accordion type="single" collapsible className="rounded-lg border border-surface-border bg-surface-card shadow-sm">
          {CHECKLIST_ACHAT.map((item, i) => (
            <AccordionItem key={item.titre} value={item.titre}>
              <AccordionTrigger className="px-5 text-ink">
                <span className="text-action-700 font-mono font-semibold mr-2">{i + 1}.</span>
                {item.titre}
              </AccordionTrigger>
              <AccordionContent className="px-5 text-ink-muted">{item.texte}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <p className="text-xs text-ink-muted border-t border-surface-border pt-4">
        Ce contenu est pédagogique et ne constitue pas un conseil en investissement personnalisé.
        Pour toute décision importante, rapprochez-vous d&apos;un professionnel agréé (votre SGI).
      </p>
    </div>
  );
}
