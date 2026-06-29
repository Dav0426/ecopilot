export type ScenarioKey = "tri" | "factures" | "assistant" | "rh" | "generique";
export type SolutionKey = "regles" | "ia_legere" | "ia_gen" | "hybride";

export type Level = "faible" | "modéré" | "élevé";
export type RiskLevel = "Faible" | "Modéré" | "Élevé";

export interface Solution {
  key: SolutionKey;
  name: string;
  icon: string;
  score: number; // 0-100 global
  hoursSaved: number; // h / mois
  cost: Level;
  costScore: number; // 0-100 (higher = plus cher)
  envImpact: Level; // indicatif
  envScore: number; // 0-100 (higher = plus d'impact)
  ecoScore: number; // 0-100 (sobriété, higher = mieux)
  risk: Level;
  riskScore: number; // 0-100 (higher = plus risqué)
  deploy: "rapide" | "moyen" | "long";
  deployScore: number; // 0-100 (higher = plus long)
  supervision: "faible" | "recommandée" | "indispensable";
  scalability: number;
  confidence: number;
  reco: string;
  pros: string[];
  cons: string[];
  radar: { axis: string; value: number }[];
  // matrices
  impactMetier: number; // x matrice 1
  sobriete: number; // y matrice 1
  effort: number; // x matrice 2
  risqueY: number; // y matrice 2
}

export interface RoadmapPhase {
  range: string;
  goal: string;
  actions: string[];
  livrable: string;
  responsable: string;
  indicateur: string;
  risque: string;
  statut: "À venir" | "En cours" | "Planifié";
  priority: "haute" | "moyenne" | "normale";
}

export interface EvalHypotheses {
  volume: number; // demandes / mois
  timePerTask: number; // minutes
  savablePercent: number; // % temps économisable
  automationLevel: number; // 0-100
  durationWeeks: number;
  budget: number; // k€
  precision: number; // 0-100
}

export interface EvalInput extends EvalHypotheses {
  name: string;
  department: string;
  processType: string;
  description: string;
  objective: string;
  scenario: ScenarioKey;
  priority: string;
  digitalLevel: "Minimaliste" | "Équilibré" | "Avancé";
  validation: "Obligatoire" | "Recommandée" | "Facultative";
  sensitivity: Level;
}

export interface Evaluation {
  id: string;
  createdAt: string;
  title: string;
  subtitle: string;
  scenario: ScenarioKey;
  department: string;
  objective: string;
  hypotheses: EvalHypotheses;
  solutions: Solution[];
  recommended: SolutionKey;
  // synthèse (de la solution recommandée)
  hoursSaved: number;
  pertinence: number;
  effort: number;
  riskLevel: RiskLevel;
  ecoScore: number;
  potential: number;
  mainReco: string;
  whyReco: string[];
  radar: { axis: string; value: number }[];
  roadmap: RoadmapPhase[];
  reportContext: string;
  hypothesisNote: string;
}

export type EvalStatus = SolutionKey; // recommended solution used as "status"
