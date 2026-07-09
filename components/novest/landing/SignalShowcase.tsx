import { SignalBadge } from "@/components/novest/SignalBadge";
import { Reveal } from "@/components/novest/landing/Reveal";

const EXAMPLES = [
  {
    signal: "VERT" as const,
    ticker: "SNTS",
    nom: "Sonatel",
    detail: "Rendement 5,8 %, résultat en croissance, tendance stable : les 3 critères sont réunis.",
  },
  {
    signal: "ORANGE" as const,
    ticker: "CIEC",
    nom: "CIE",
    detail: "Bon dividende, mais un seul autre critère validé : une valeur à surveiller.",
  },
  {
    signal: "ROUGE" as const,
    ticker: "UNXC",
    nom: "Uniwax",
    detail: "Pas de dividende ni de croissance identifiée : la prudence est de mise.",
  },
];

export function SignalShowcase() {
  return (
    <section className="bg-brand-900 py-20">
      <div className="container">
        <Reveal>
          <h2 className="text-3xl font-bold text-white text-center">
            Le signal tricolore, en un coup d&apos;œil
          </h2>
          <p className="mt-3 text-white/70 text-center max-w-xl mx-auto">
            Chaque valeur suivie reçoit un score sur 3 critères — rendement, tendance, croissance
            du résultat — traduit en un badge simple.
          </p>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {EXAMPLES.map((ex, i) => (
            <Reveal key={ex.ticker} delay={i * 80}>
              <div className="rounded-lg bg-white/5 border border-white/10 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-white/50">{ex.ticker}</p>
                    <p className="font-semibold text-white">{ex.nom}</p>
                  </div>
                  <SignalBadge signal={ex.signal} />
                </div>
                <p className="mt-3 text-sm text-white/70">{ex.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
