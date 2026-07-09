import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/novest/landing/Reveal";

export function FinalCta() {
  return (
    <section className="bg-gradient-to-b from-brand-700 to-brand py-24">
      <div className="container text-center">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-white max-w-2xl mx-auto">
            Prêt à investir avec méthode ?
          </h2>
          <p className="mt-4 text-white/80 max-w-lg mx-auto">
            Ouvrez votre dashboard Novest gratuitement, aucune inscription requise pour commencer
            à explorer.
          </p>
          <Button asChild size="lg" variant="action" className="mt-8">
            <Link href="/app/signaux">Ouvrir mon dashboard</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
