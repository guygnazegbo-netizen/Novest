import { Reveal } from "@/components/novest/landing/Reveal";

const STEPS = [
  {
    title: "Choisissez vos valeurs suivies",
    text: "Parcourez le catalogue des 48 sociétés cotées et sélectionnez celles qui vous intéressent.",
  },
  {
    title: "Consultez vos signaux et l'actualité",
    text: "Un coup d'œil suffit pour savoir où en sont vos valeurs et ce qui se passe sur le marché.",
  },
  {
    title: "Simulez avant d'acheter",
    text: "Testez un montant, comparez le rendement projeté, avant de passer un ordre chez votre SGI.",
  },
  {
    title: "Suivez votre portefeuille et vos dividendes",
    text: "Enregistrez vos transactions et vos dividendes reçus pour garder une vue d'ensemble claire.",
  },
];

export function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="bg-brand py-20">
      <div className="container">
        <Reveal>
          <h2 className="text-3xl font-bold text-white text-center">Comment ça marche</h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-4 gap-8">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="text-center md:text-left">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-action text-ink font-bold font-mono">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-semibold text-white">{s.title}</h3>
                <p className="mt-1.5 text-sm text-white/70">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
