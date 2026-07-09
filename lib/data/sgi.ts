export interface SGIEntry {
  nom: string;
  pays: string;
  ville: string;
  rattachement: string;
}

export const ANNUAIRE_SGI: SGIEntry[] = [
  { nom: "AGI Finance", pays: "CI", ville: "Abidjan", rattachement: "Indépendante" },
  { nom: "Hudson & Cie", pays: "CI", ville: "Abidjan", rattachement: "Indépendante, l'une des pionnières de la BRVM" },
  { nom: "NSIA Finance", pays: "CI", ville: "Abidjan", rattachement: "Groupe NSIA" },
  { nom: "EDC Investment Corporation", pays: "CI", ville: "Abidjan", rattachement: "Groupe Ecobank" },
  { nom: "Société Générale Capital Securities WA", pays: "CI", ville: "Abidjan", rattachement: "Groupe Société Générale (ex-Sogebourse)" },
  { nom: "Atlantique Finance", pays: "CI", ville: "Abidjan", rattachement: "Groupe Banque Atlantique / BCP" },
  { nom: "BNI Finances", pays: "CI", ville: "Abidjan", rattachement: "Groupe BNI" },
  { nom: "BICI Bourse", pays: "CI", ville: "Abidjan", rattachement: "Groupe BICICI" },
  { nom: "Attijari Securities West Africa", pays: "CI", ville: "Abidjan", rattachement: "Groupe Attijariwafa (SIB)" },
  { nom: "BOA Capital Securities", pays: "CI", ville: "Abidjan", rattachement: "Groupe Bank of Africa" },
  { nom: "Sirius Capital", pays: "CI", ville: "Abidjan", rattachement: "Indépendante" },
  { nom: "MAC African SGI", pays: "CI", ville: "Abidjan", rattachement: "Indépendante" },
  { nom: "Bridge Securities", pays: "CI", ville: "Abidjan", rattachement: "Groupe Teyliom / Bridge Bank" },
  { nom: "Phoenix Capital Management", pays: "CI", ville: "Abidjan", rattachement: "Indépendante" },
  { nom: "CGF Bourse", pays: "SN", ville: "Dakar", rattachement: "Indépendante, historique au Sénégal" },
  { nom: "Impaxis Securities", pays: "SN", ville: "Dakar", rattachement: "Indépendante" },
  { nom: "Everest Finance", pays: "SN", ville: "Dakar", rattachement: "Indépendante" },
  { nom: "Invictus Capital & Finance", pays: "SN", ville: "Dakar", rattachement: "Indépendante" },
  { nom: "Africabourse", pays: "BJ", ville: "Cotonou", rattachement: "Indépendante" },
  { nom: "BIBE Finance & Securities", pays: "BJ", ville: "Cotonou", rattachement: "Indépendante" },
  { nom: "SGI Bénin", pays: "BJ", ville: "Cotonou", rattachement: "Historique au Bénin" },
  { nom: "United Capital for Africa (UCA)", pays: "BJ", ville: "Cotonou", rattachement: "Indépendante" },
  { nom: "Coris Bourse", pays: "BF", ville: "Ouagadougou", rattachement: "Groupe Coris" },
  { nom: "SBIF", pays: "BF", ville: "Ouagadougou", rattachement: "Société Burkinabè d'Intermédiation Financière" },
  { nom: "SGI Togo", pays: "TG", ville: "Lomé", rattachement: "Historique au Togo" },
  { nom: "SGI Mali", pays: "ML", ville: "Bamako", rattachement: "Historique au Mali" },
  { nom: "SGI Niger", pays: "NE", ville: "Niamey", rattachement: "Historique au Niger" },
];

export const CRITERES_CHOIX_SGI = [
  {
    titre: "Les frais de courtage",
    texte:
      "Le pourcentage prélevé sur chaque ordre (souvent 0,8 à 1,5 %, parfois avec un minimum fixe). Sur un achat de 500 000 F, 1 % = 5 000 F. Comparez, et demandez la grille tarifaire complète par écrit.",
  },
  {
    titre: "Les droits de garde",
    texte:
      "Frais annuels pour conserver vos titres (fixes ou en % du portefeuille). Certaines SGI ne facturent rien, d'autres 5 000-20 000 F/an. Sur un petit portefeuille, ça pèse.",
  },
  {
    titre: "Les frais d'ouverture et de tenue de compte",
    texte:
      "Ouverture parfois gratuite, parfois 10 000-25 000 F. Vérifiez aussi les frais de virement des dividendes vers votre compte bancaire.",
  },
  {
    titre: "L'accès en ligne",
    texte:
      "Plateforme web ou appli pour voir votre portefeuille et passer des ordres ? Ou tout par email/WhatsApp/déplacement ? Un accès en ligne fait gagner beaucoup de temps.",
  },
  {
    titre: "Le conseil et l'information",
    texte:
      "Notes de recherche, alertes résultats, accompagnement des débutants. Une SGI qui explique vaut mieux qu'une SGI muette.",
  },
  {
    titre: "La réactivité d'exécution",
    texte:
      "Vos ordres sont-ils passés le jour même ? Demandez le délai moyen. Sur les valeurs peu liquides, la réactivité change le prix obtenu.",
  },
  {
    titre: "La solidité et l'agrément",
    texte:
      "Vérifiez que la SGI figure sur la liste officielle de l'AMF-UMOA. Vos titres sont conservés au DC/BR (dépositaire central) : ils restent à vous même si la SGI ferme.",
  },
];

export const ETAPES_OUVERTURE_COMPTE = [
  {
    titre: "Choisir sa SGI",
    texte:
      "Comparez 2-3 SGI avec les critères ci-dessus. Rien n'empêche d'appeler et de poser vos questions avant de choisir.",
  },
  {
    titre: "Préparer les pièces",
    texte:
      "Pièce d'identité (CNI ou passeport), justificatif de domicile, RIB bancaire, parfois une photo. Pour une entreprise : RCCM, statuts, DFE.",
  },
  {
    titre: "Signer la convention de compte",
    texte:
      "Le contrat qui vous lie à la SGI : lisez la grille tarifaire annexée avant de signer.",
  },
  {
    titre: "Alimenter le compte",
    texte:
      "Virement ou dépôt du montant à investir. Certaines SGI demandent un minimum (souvent 50 000 à 100 000 F).",
  },
  {
    titre: "Passer son premier ordre",
    texte:
      "Indiquez la valeur, la quantité et le type d'ordre (au marché ou à cours limité). Vous recevez ensuite un avis d'opéré : conservez-le, c'est votre justificatif comptable.",
  },
  {
    titre: "Bon à savoir : changer de SGI",
    texte:
      "Vous pouvez transférer vos titres d'une SGI à une autre sans les vendre (frais de transfert possibles). Vos titres sont enregistrés au DC/BR, pas « enfermés » chez la SGI.",
  },
];
