import type { ScenarioKey, SolutionKey } from "../lib/types";

export interface SolutionProfile {
  key: SolutionKey;
  name: string;
  short: string;
  icon: string;
  env: number; // impact environnemental indicatif (0-100, + = pire)
  risk: number; // 0-100 (+ = pire)
  cost: number; // 0-100 (+ = plus cher)
  deploy: number; // 0-100 (+ = plus long)
  capture: number; // fraction du temps économisable réellement captée
  scalability: number;
  confidence: number;
  supervision: "faible" | "recommandée" | "indispensable";
  reco: string;
  pros: string[];
  cons: string[];
}

export const SOLUTIONS: Record<SolutionKey, SolutionProfile> = {
  regles: {
    key: "regles",
    name: "Automatisation par règles simples",
    short: "Règles simples",
    icon: "ListChecks",
    env: 20, risk: 20, cost: 28, deploy: 22, capture: 0.55, scalability: 58, confidence: 82,
    supervision: "faible",
    reco: "Idéale pour les tâches répétitives, structurées et peu sensibles.",
    pros: ["Mise en œuvre rapide", "Coût et impact faibles", "Comportement prévisible et auditable"],
    cons: ["Moins efficace sur les demandes ambiguës", "Maintenance des règles à prévoir"],
  },
  ia_legere: {
    key: "ia_legere",
    name: "IA spécialisée légère",
    short: "IA spécialisée légère",
    icon: "Cpu",
    env: 44, risk: 34, cost: 50, deploy: 48, capture: 0.68, scalability: 74, confidence: 78,
    supervision: "recommandée",
    reco: "Pertinente pour classifier, router ou prédire à partir de données structurées.",
    pros: ["Bonne précision pour classifier / router", "Coût maîtrisé", "Déploiement modéré"],
    cons: ["Nécessite des données structurées", "Périmètre limité à une tâche"],
  },
  ia_gen: {
    key: "ia_gen",
    name: "IA générative avec validation humaine",
    short: "IA générative assistée",
    icon: "Sparkles",
    env: 74, risk: 58, cost: 64, deploy: 56, capture: 0.74, scalability: 80, confidence: 64,
    supervision: "indispensable",
    reco: "Pertinente pour des contenus complexes : résumé, rédaction, recherche assistée.",
    pros: ["Excellente pour résumer / rédiger / rechercher", "Couvre les cas complexes", "Expérience utilisateur riche"],
    cons: ["Validation humaine indispensable", "Coût et impact plus élevés", "Risque d'erreurs à contrôler"],
  },
  hybride: {
    key: "hybride",
    name: "Approche hybride : automatisation + IA + validation humaine",
    short: "Approche hybride",
    icon: "Workflow",
    env: 46, risk: 38, cost: 56, deploy: 58, capture: 0.80, scalability: 82, confidence: 76,
    supervision: "recommandée",
    reco: "Combine règles, IA et validation humaine pour un équilibre optimal.",
    pros: ["Meilleur compromis global", "Automatise le simple, assiste le complexe", "Conserve la validation humaine"],
    cons: ["Nécessite une bonne gouvernance", "Intégration un peu plus exigeante"],
  },
};

export const SOLUTION_LIST: SolutionKey[] = ["regles", "ia_legere", "ia_gen", "hybride"];

// Adéquation scénario / solution (0-100) — pilote la recommandation et la pertinence
export const SCENARIO_FIT: Record<ScenarioKey, Record<SolutionKey, number>> = {
  tri: { regles: 70, ia_legere: 80, ia_gen: 72, hybride: 90 },
  factures: { regles: 78, ia_legere: 90, ia_gen: 60, hybride: 82 },
  assistant: { regles: 40, ia_legere: 62, ia_gen: 88, hybride: 78 },
  rh: { regles: 60, ia_legere: 74, ia_gen: 78, hybride: 84 },
  generique: { regles: 82, ia_legere: 70, ia_gen: 56, hybride: 74 },
};

export const WHY_RECO: Record<SolutionKey, string[]> = {
  regles: [
    "Couvre l'essentiel des cas répétitifs avec un coût minimal",
    "Comportement prévisible, simple à auditer et à corriger",
    "Évite de mobiliser une IA pour un besoin structuré et simple",
  ],
  ia_legere: [
    "Classe et route les demandes avec une bonne précision",
    "Reste sobre et maîtrisée par rapport à une IA générative",
    "S'appuie sur des données structurées déjà disponibles",
  ],
  ia_gen: [
    "Traite efficacement les contenus complexes et variés",
    "Assiste les collaborateurs sans les remplacer (validation humaine)",
    "Apporte une vraie valeur là où les règles atteignent leurs limites",
  ],
  hybride: [
    "Réduit fortement les tâches répétitives",
    "Conserve l'expertise humaine sur les cas sensibles",
    "Évite de mobiliser une IA avancée pour des besoins simples",
  ],
};
