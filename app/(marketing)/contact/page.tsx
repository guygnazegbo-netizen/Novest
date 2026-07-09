export default function ContactPage() {
  return (
    <div className="container py-16 max-w-3xl">
      <h1 className="text-3xl font-bold text-brand mb-6">Contact</h1>
      <div className="prose prose-slate max-w-none text-ink-muted space-y-4">
        <p>
          Une question sur Novest, une suggestion ou un bug à signaler&nbsp;? Écrivez-nous à{" "}
          <a href="mailto:contact@novest.app" className="text-brand underline">
            contact@novest.app
          </a>
          .
        </p>
        <p>
          Pour toute question relative à un compte titres, une transaction ou un ordre de bourse,
          contactez directement votre SGI — Novest ne peut pas intervenir sur vos opérations
          boursières.
        </p>
      </div>
    </div>
  );
}
