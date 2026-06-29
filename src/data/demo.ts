import type { Evaluation } from "../lib/types";
import { makeSeed } from "../lib/engine";

export const KPIS = [
  { key: "evals", label: "Évaluations réalisées", value: "24", icon: "ClipboardCheck" },
  { key: "hours", label: "Heures optimisées estimées / mois", value: "326 h", icon: "Clock" },
  { key: "impact", label: "Projets à fort impact", value: "9", icon: "TrendingUp" },
  { key: "reco", label: "Solutions recommandées", value: "17", icon: "Lightbulb" },
];

export const RECO_OF_MOMENT = {
  title: "L'IA la plus avancée n'est pas toujours la meilleure solution",
  text: "Pour le tri de demandes simples, une automatisation par règles peut offrir 70 % du gain potentiel avec un coût, un risque et un impact environnemental plus faibles.",
};

export const SOLUTION_DISTRIBUTION = [
  { name: "Règles simples", value: 5 },
  { name: "IA spécialisée légère", value: 4 },
  { name: "IA générative assistée", value: 3 },
  { name: "Approche hybride", value: 5 },
];

export const RECENT_EVALS = [
  { id: "ec-demo-tri", name: "Tri des e-mails clients", solution: "Solution hybride", tag: "Impact élevé" },
  { id: "ec-demo-factures", name: "Validation de factures", solution: "IA spécialisée", tag: "Impact élevé" },
  { id: "ec-demo-assistant", name: "FAQ interne RH", solution: "IA générative assistée", tag: "À analyser" },
  { id: "ec-demo-materiel", name: "Demandes de matériel", solution: "Règles simples", tag: "Quick win" },
];

export const DECISIONS = [
  "Valider les critères de sécurité",
  "Identifier les données sensibles",
  "Définir les indicateurs de succès",
  "Sélectionner un périmètre pilote",
];

export const EXAMPLE_DESCRIPTION =
  "Chaque mois, le service client reçoit de nombreux e-mails. Les collaborateurs doivent lire chaque demande, identifier son sujet, la transférer au bon service et rédiger une première réponse. Certaines demandes sont simples, d'autres nécessitent une expertise humaine. Nous voulons réduire le temps de tri et améliorer le délai de réponse.";

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

export const SEED_EVALS: Evaluation[] = [
  makeSeed("tri", { id: "ec-demo-tri", title: "Tri des demandes clients", department: "Relation client", createdAt: daysAgo(1) }, { savablePercent: 26 }),
  makeSeed("factures", { id: "ec-demo-factures", title: "Validation de factures", department: "Comptabilité", createdAt: daysAgo(3) }, { savablePercent: 46 }),
  makeSeed("assistant", { id: "ec-demo-assistant", title: "Assistant de connaissances RH", department: "Ressources humaines", createdAt: daysAgo(5) }, { savablePercent: 24 }),
  makeSeed("generique", { id: "ec-demo-materiel", title: "Gestion de demandes de matériel", department: "Moyens généraux", createdAt: daysAgo(7) }, { savablePercent: 45, volume: 800, timePerTask: 6 }),
  makeSeed("rh", { id: "ec-demo-rh", title: "Assistant RH", department: "Ressources humaines", createdAt: daysAgo(9) }),
  makeSeed("assistant", { id: "ec-demo-docs", title: "Recherche documentaire interne", department: "Support interne", createdAt: daysAgo(12) }),
  makeSeed("generique", { id: "ec-demo-commandes", title: "Suivi de commandes", department: "Logistique", createdAt: daysAgo(15) }),
];

export const DEMO_CASES = [
  { id: "ec-demo-tri", title: "Tri de demandes clients", icon: "Inbox", solution: "Approche hybride", gain: "42 h / mois", score: 89, risk: "Modéré", desc: "Beaucoup de demandes entrantes, mélange de cas simples et complexes." },
  { id: "ec-demo-factures", title: "Validation de factures", icon: "ReceiptText", solution: "IA spécialisée légère", gain: "54 h / mois", score: 87, risk: "Maîtrisable", desc: "Contrôles répétitifs sur des documents structurés." },
  { id: "ec-demo-assistant", title: "Assistant de connaissances RH", icon: "BookOpen", solution: "IA générative assistée", gain: "31 h / mois", score: 81, risk: "Modéré", desc: "Recherche d'information dans des contenus variés et non structurés." },
  { id: "ec-demo-materiel", title: "Gestion de demandes de matériel", icon: "Boxes", solution: "Règles simples", gain: "19 h / mois", score: 78, risk: "Faible", desc: "Demandes simples, répétitives et peu sensibles." },
];

// Insights
export const INSIGHT_OF_WEEK =
  "Dans les évaluations simulées, les solutions hybrides offrent le meilleur équilibre entre gain de temps et maîtrise des risques pour les processus contenant à la fois des tâches répétitives et des cas complexes.";

export const RECO_RATE = [
  { name: "Règles simples", value: 23 },
  { name: "IA spécialisée légère", value: 19 },
  { name: "IA générative assistée", value: 14 },
  { name: "Approche hybride", value: 31 },
];

export const RISK_SPLIT = [
  { name: "Faible", value: 9 },
  { name: "Modéré", value: 11 },
  { name: "Élevé", value: 4 },
];

export const TOP_PROJECTS = [
  { label: "Tri des demandes clients", value: 89 },
  { label: "Validation de factures", value: 87 },
  { label: "Assistant RH", value: 84 },
  { label: "Assistant de connaissances", value: 81 },
  { label: "Suivi de commandes", value: 78 },
];

export const GAIN_VS_SOBRIETY = [
  { name: "Règles simples", gain: 28, sobriete: 80 },
  { name: "IA spécialisée", gain: 38, sobriete: 56 },
  { name: "IA générative", gain: 45, sobriete: 26 },
  { name: "Hybride", gain: 42, sobriete: 54 },
];

export const AVG_HOURS = 326;
export const AVG_ECO = 57;
