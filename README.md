# EcoPilot — AI & Digital Sustainability Studio

**L'aide à la décision pour choisir la bonne technologie pour le bon usage.**

EcoPilot compare plusieurs approches de digitalisation et d'intelligence artificielle pour un
besoin métier donné, selon le gain de productivité, le coût, le risque, la sécurité des données,
l'effort de déploiement, l'impact environnemental indicatif et le besoin de validation humaine —
afin d'éviter de surdimensionner la technologie.

> 🧪 **Prototype indépendant**, présenté comme une démonstration. Les résultats reposent sur des
> **scénarios locaux et des hypothèses pédagogiques ajustables** — aucune API payante, aucune clé,
> aucun serveur externe, aucune base distante, aucune donnée réelle.
>
> ⚠️ Les indicateurs environnementaux et financiers ne sont **pas** des données réelles : ce sont
> des estimations pédagogiques construites à partir d'hypothèses configurables (curseurs).

---

## ✨ Fonctionnalités

- **Vue d'ensemble** : KPIs, recommandation du moment, répartition des solutions, évaluations récentes, décisions à prendre.
- **Nouvelle évaluation** : parcours guidé en 4 étapes (besoin → cas de référence → priorités → hypothèses) avec **curseurs** qui modifient réellement les résultats, puis animation de simulation.
- **Moteur de simulation local** : détection du cas par mots-clés, comparaison transparente de 4 solutions (règles simples · IA spécialisée légère · IA générative assistée · approche hybride).
- **Résultat** en 5 onglets :
  - **Synthèse** (6 indicateurs, recommandation, jauge de potentiel, radar, « pourquoi ? ») ;
  - **Comparateur** (4 cartes détaillées + 2 matrices de décision interactives + comparaison des compromis) ;
  - **Impact responsable** (Eco Score, impact indicatif par solution, garde-fous, questions clés) ;
  - **Plan de déploiement** (feuille de route 30 / 60 / 90 jours + critères de réussite) ;
  - **Rapport** de direction imprimable / exportable en PDF.
- **Comparateur** (page dédiée), **Mes évaluations** (recherche, filtres, CRUD, export JSON, LocalStorage), **Cas de démonstration** (4), **Insights**, **IA responsable**, **Paramètres** (thème, animations, export/import JSON, préférences).

## 🛠️ Technologies

React · TypeScript · Vite · Tailwind CSS · lucide-react · Recharts · Framer Motion · LocalStorage.
Composants d'interface maison dans le style shadcn/ui, pour une démo 100 % autonome.

## 🚀 Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## ⚠️ Limites du mode démonstration

- Les scores, gains, coûts et indices environnementaux sont des **estimations pédagogiques** issues
  d'hypothèses ajustables — **pas** des données réelles, et **aucune** émission carbone réelle n'est calculée.
- Pas de connexion à un système d'information, pas de données d'entreprise réelles.
- L'outil n'effectue aucune recommandation automatique sans validation humaine.

## 🔌 Remplacer le moteur local par une vraie API IA

Le moteur est isolé dans `src/lib/engine.ts` (fonction pure `buildEvaluation`). Pour brancher une
vraie IA : remplacer cette fonction par un appel à une fonction serveur sécurisée (ex. route API)
qui analyse la description en langage naturel et renvoie la même structure `Evaluation`. L'interface
n'a pas besoin d'être modifiée.

## 🌍 Connecter à de vraies données d'impact (version entreprise)

Remplacer les coefficients de `src/data/solutions.ts` par des facteurs issus de bases reconnues
(intensité énergétique, facteurs d'émission), brancher les volumes réels via le SI, et conserver la
boucle « estimation → mesure réelle » pour fiabiliser les indicateurs.

---

### Phrase pour CV

« Conception d'un prototype d'aide à la décision permettant de comparer des solutions de
digitalisation et d'IA selon leur impact métier, leur niveau de risque, leur sobriété numérique et
les besoins de validation humaine. »

_Prototype réalisé dans un cadre pédagogique (recherche d'alternance en transformation digitale)._
