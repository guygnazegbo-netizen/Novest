# Novest — Le copilote de l'investisseur BRVM

> Novest est une plateforme hybride conçue pour démystifier la Bourse Régionale des Valeurs
> Mobilières (BRVM). C'est un outil double, combinant un espace d'apprentissage immersif et un
> tableau de bord d'aide à la décision, spécialement pensé pour les débutants et les amateurs
> d'investissement en Afrique de l'Ouest.

Tableau de bord d'aide à la décision pour les investisseurs particuliers de la Bourse Régionale
des Valeurs Mobilières (BRVM, Abidjan) : signaux tricolores, portefeuille réel, simulateur
d'achat, calendrier des dividendes, fiche par action avec graphique interactif, actualités,
pédagogie et annuaire des SGI.

## Lancer le projet

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000). L'application est utilisable immédiatement
avec le catalogue des 48 sociétés cotées pré-chargé — aucune configuration n'est requise pour
explorer le produit.

## Variables d'environnement (optionnel)

Les fonctionnalités d'actualisation par IA (cours, historique de cours, actualités) sont
optionnelles et nécessitent une clé API Anthropic. Copiez `.env.local.example` vers `.env.local`
et renseignez votre clé :

```bash
ANTHROPIC_API_KEY=sk-ant-...
```

Sans cette clé, le reste de l'application (catalogue, portefeuille, simulateur, apprentissage,
journal, etc.) fonctionne normalement — seuls les boutons « Actualiser (IA) » / « Charger (IA) »
afficheront un message d'erreur explicite invitant à configurer la clé.

## Structure du projet

```
app/
  (marketing)/        Landing page + pages légales (layout navbar/footer marketing)
  app/                 Application (layout sidebar/header), 11 écrans sous /app/*
  api/                 Routes serveur IA : /api/refresh, /api/history, /api/news
components/
  ui/                  Composants shadcn/ui restylés avec le design system Novest
  novest/              Composants métier (cartes, graphique, formulaires, layout applicatif)
lib/
  data/                Catalogue des 48 sociétés + contenus pédagogiques + annuaire SGI
  store.ts             Store Zustand (persist localStorage, clé "novest-store-v1")
  calculations.ts      Score/signal, PRU (coût moyen pondéré), synthèse portefeuille
  format.ts            Formatage FCFA / pourcentages / dates (Intl, fr-FR)
  ai.ts                Appel Anthropic (web_search) + extraction JSON
types/                 Types partagés (Company, Transaction, SignalParams, ...)
```

## Choix techniques notables

- **Next.js 16 (App Router) + Tailwind CSS v3** : v3 a été choisi plutôt que le v4 par défaut de
  `create-next-app` pour un couplage plus prévisible avec `tailwind.config.ts` et shadcn/ui.
- **Design system** : toutes les couleurs (`brand`, `surface`, `action`, `ink`, `positive`,
  `warning`, `negative`) sont définies dans `tailwind.config.ts`, jamais en dur dans les
  composants. `action.700` a été ajouté comme variante foncée pour l'usage en **texte** (le
  orange `action.DEFAULT` n'offre qu'un contraste ~2:1 sur fond blanc, insuffisant pour du texte —
  il reste utilisé uniquement en fond de bouton avec du texte `ink` foncé, contraste ~8.8:1).
- **Zustand + persist** : aucun backend en V1. Le portefeuille, le catalogue (surcharges), les
  seuils, le journal et les actualités chargées sont stockés dans `localStorage`.
- **PRU** : calculé en coût moyen pondéré (pas de PEPS) — voir `lib/calculations.ts`.
- **Police monospace sur les chiffres** : JetBrains Mono + `tabular-nums`, appliqué
  systématiquement via la classe utilitaire `font-numeric` sur tous les cours, montants et %.
- **Routes IA côté serveur uniquement** : `ANTHROPIC_API_KEY` n'est jamais exposée au client.
  Modèle `claude-sonnet-4-6` avec l'outil `web_search`, réponses validées avec Zod avant renvoi.

## Limitations connues de la V1

- **Pas de backend** : les données ne sont pas partagées entre appareils/navigateurs. Vider le
  cache du navigateur efface le portefeuille et les réglages.
- **Données de marché figées à l'initialisation** : `tendance6mPct` est à 0 et `moisDetachement`
  souvent inconnu (`0`) pour la plupart des valeurs. À actualiser manuellement (Catalogue) ou via
  IA (bouton « Actualiser »).
- **Mode sombre** : implémenté comme bascule dans Réglages et pour les composants shadcn de base
  (fond, cartes, bordures via variables CSS), mais la plupart des composants Novest utilisent
  directement les tokens clairs (`surface`, `ink`, `brand`) sans variante sombre dédiée — c'était
  un bonus explicitement secondaire par rapport au thème clair.
- **IA optionnelle** : sans `ANTHROPIC_API_KEY`, les 3 routes `/api/*` renvoient une erreur claire
  plutôt qu'un crash ; le reste du produit n'en dépend pas.
- **Annuaire des SGI** : liste indicative saisie manuellement, non connectée à un registre officiel
  (renvoi vers amf-umoa.org / brvm.org pour la liste à jour).

## Avertissement

Novest est un outil pédagogique et d'aide à la décision, **pas un conseil en investissement**.
Pour investir à la BRVM, ouvrez un compte auprès d'une société de gestion et d'intermédiation
(SGI) agréée par l'AMF-UMOA.
