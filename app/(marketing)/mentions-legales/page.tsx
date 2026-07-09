export default function MentionsLegalesPage() {
  return (
    <div className="container py-16 max-w-3xl">
      <h1 className="text-3xl font-bold text-brand mb-6">Mentions légales</h1>
      <div className="prose prose-slate max-w-none text-ink-muted space-y-4">
        <p>
          Novest est un outil pédagogique et d&apos;aide à la décision destiné aux investisseurs
          particuliers de la BRVM (Bourse Régionale des Valeurs Mobilières). Novest n&apos;est ni
          une société de gestion et d&apos;intermédiation (SGI), ni un conseiller en investissement
          agréé.
        </p>
        <p>
          Les informations, signaux et simulations présentés sur cette application sont fournis à
          titre indicatif et ne constituent en aucun cas un conseil en investissement personnalisé.
          Toute décision d&apos;investissement relève de la seule responsabilité de
          l&apos;utilisateur.
        </p>
        <p>
          Pour investir à la BRVM, vous devez ouvrir un compte titres auprès d&apos;une SGI agréée
          par l&apos;Autorité des Marchés Financiers de l&apos;UMOA (AMF-UMOA). Consultez
          amf-umoa.org et brvm.org pour la liste officielle des intermédiaires agréés.
        </p>
      </div>
    </div>
  );
}
