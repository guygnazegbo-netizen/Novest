export default function ConfidentialitePage() {
  return (
    <div className="container py-16 max-w-3xl">
      <h1 className="text-3xl font-bold text-brand mb-6">Confidentialité</h1>
      <div className="prose prose-slate max-w-none text-ink-muted space-y-4">
        <p>
          Novest fonctionne entièrement côté client : votre portefeuille, vos transactions, vos
          notes et votre journal sont stockés uniquement dans le stockage local
          (<code>localStorage</code>) de votre navigateur, sur votre appareil.
        </p>
        <p>
          Aucune donnée personnelle ou financière n&apos;est transmise à un serveur Novest. Les
          fonctionnalités d&apos;actualisation par IA (cours, historique, actualités) envoient
          uniquement les tickers ou informations publiques nécessaires à la recherche, via une
          route serveur qui ne stocke rien.
        </p>
        <p>
          Vider le cache de votre navigateur ou utiliser la fonction &laquo;&nbsp;Réinitialiser
          l&apos;application&nbsp;&raquo; dans les Réglages supprime définitivement ces données.
        </p>
      </div>
    </div>
  );
}
