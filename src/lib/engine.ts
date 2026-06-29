import type {
  Evaluation, EvalInput, RoadmapPhase, RiskLevel, ScenarioKey, Solution, SolutionKey, Level,
} from "./types";
import { SOLUTIONS, SOLUTION_LIST, SCENARIO_FIT, WHY_RECO } from "../data/solutions";
import { SCENARIOS } from "../data/scenarios";
import { uid, clamp } from "./utils";

const KEYWORDS: Record<Exclude<ScenarioKey, "generique">, string[]> = {
  tri: ["e-mail", "email", "mail", "client", "demande", "service client", "ticket", "réclamation", "reclamation", "réponse", "reponse", "tri", "routage"],
  factures: ["facture", "fournisseur", "paiement", "comptabilité", "comptabilite", "validation", "bon de commande", "règlement", "reglement"],
  assistant: ["connaissance", "information", "procédure", "procedure", "faq", "documentation", "recherche", "support interne"],
  rh: ["congé", "conge", "absence", "salarié", "salarie", "contrat", "onboarding", "recrutement", "formation", "rh"],
};

export function detectScenario(text: string): ScenarioKey {
  const t = (text || "").toLowerCase();
  let best: ScenarioKey = "generique";
  let bestScore = 0;
  (Object.keys(KEYWORDS) as Exclude<ScenarioKey, "generique">[]).forEach((key) => {
    const s = KEYWORDS[key].reduce((acc, kw) => acc + (t.includes(kw) ? 1 : 0), 0);
    if (s > bestScore) { bestScore = s; best = key; }
  });
  return best;
}

const levelFromScore = (n: number): Level => (n < 33 ? "faible" : n < 58 ? "modéré" : "élevé");
const deployLabel = (n: number): "rapide" | "moyen" | "long" => (n < 33 ? "rapide" : n < 56 ? "moyen" : "long");
const riskLabelFor = (n: number): RiskLevel => (n < 33 ? "Faible" : n < 58 ? "Modéré" : "Élevé");

const PRIORITY_ADJ: Record<string, Partial<Record<SolutionKey, number>>> = {
  "Réduire les délais": { hybride: 3, ia_legere: 3, regles: 1 },
  "Réduire les coûts": { regles: 8, ia_legere: 2, ia_gen: -8, hybride: -2 },
  "Améliorer la qualité": { ia_gen: 8, hybride: 4, regles: -6 },
  "Améliorer l'expérience collaborateur": { hybride: 5, ia_gen: 4, regles: -2 },
  "Réduire les erreurs": { ia_legere: 6, hybride: 5, regles: -2 },
  "Réduire l'impact environnemental": { regles: 8, hybride: 3, ia_legere: 1, ia_gen: -12 },
};
const DIGITAL_ADJ: Record<string, Partial<Record<SolutionKey, number>>> = {
  Minimaliste: { regles: 8, ia_legere: 2, ia_gen: -10, hybride: -2 },
  Équilibré: { hybride: 4, ia_legere: 2 },
  Avancé: { ia_gen: 8, hybride: 4, regles: -8 },
};
const sensitivityBoost = (s: Level) => (s === "élevé" ? 12 : s === "modéré" ? 5 : 0);
const validationAdj = (v: string) => (v === "Obligatoire" ? -6 : v === "Facultative" ? 8 : 0);

const MAIN_RECO: Record<ScenarioKey, string> = {
  tri: "Utiliser des règles simples pour identifier et router les demandes courantes, puis proposer une assistance IA aux collaborateurs pour les cas plus complexes, avec validation humaine avant envoi au client.",
  factures: "S'appuyer sur une IA spécialisée pour pré-contrôler et rapprocher automatiquement les factures, en conservant une validation humaine sur les écarts et les montants élevés.",
  assistant: "Mettre une IA générative au service des collaborateurs pour rechercher et résumer l'information interne, avec citation des sources et supervision humaine sur les réponses sensibles.",
  rh: "Automatiser les demandes RH structurées par des règles, assister les cas particuliers par l'IA, et conserver une validation humaine sur les situations sensibles.",
  generique: "Automatiser le traitement des demandes simples par des règles claires, et n'escalader vers une IA ou un humain que les cas qui le nécessitent vraiment.",
};

function buildRoadmap(recoName: string): RoadmapPhase[] {
  return [
    { range: "0 à 30 jours", goal: "Cadrer et prototyper", actions: ["Cartographier le processus", "Définir les données utilisables", "Choisir les indicateurs de succès", "Créer un prototype limité", "Préparer les règles de sécurité"], livrable: "Cadrage + prototype restreint", responsable: "Chef de projet digital", indicateur: "Périmètre et KPIs validés", risque: "Périmètre trop large", statut: "En cours", priority: "haute" },
    { range: "31 à 60 jours", goal: "Tester sur un pilote", actions: ["Tester sur un périmètre pilote", "Recueillir les retours utilisateurs", "Ajuster les règles", "Mesurer le temps gagné", "Documenter les erreurs rencontrées"], livrable: `Pilote « ${recoName} » évalué`, responsable: "Product Owner", indicateur: "Gain de temps confirmé sur le pilote", risque: "Adoption insuffisante", statut: "Planifié", priority: "haute" },
    { range: "61 à 90 jours", goal: "Déployer et gouverner", actions: ["Déployer progressivement", "Former les équipes", "Mettre en place un suivi", "Établir une gouvernance", "Comparer les résultats réels avec les estimations"], livrable: "Déploiement + gouvernance", responsable: "Responsable transformation", indicateur: "Écart estimation / réel mesuré", risque: "Dérive sans suivi", statut: "Planifié", priority: "moyenne" },
  ];
}

function buildSolution(key: SolutionKey, input: EvalInput, savableHours: number, maxHours: number): Omit<Solution, "score"> & { score: number } {
  const p = SOLUTIONS[key];
  const fit = SCENARIO_FIT[input.scenario][key];

  const automationFactor = 0.75 + (input.automationLevel / 100) * 0.35;
  const hoursSaved = Math.round(savableHours * p.capture * automationFactor);

  const envScore = clamp(p.env + (input.precision > 80 && key === "ia_gen" ? 6 : 0) + (input.volume > 1500 && key === "ia_gen" ? 5 : 0));
  const ecoScore = 100 - envScore;
  const riskScore = clamp(p.risk + sensitivityBoost(input.sensitivity) * (key === "ia_gen" ? 1 : key === "regles" ? 0.3 : 0.6) + validationAdj(input.validation));
  const costScore = clamp(p.cost + (input.durationWeeks - 8) * 0.8 + (input.budget < 20 ? 6 : 0));
  const deployScore = clamp(p.deploy + (input.durationWeeks - 8) * 0.7);

  const pertinence = clamp(fit + (PRIORITY_ADJ[input.priority]?.[key] ?? 0) + (DIGITAL_ADJ[input.digitalLevel]?.[key] ?? 0));
  const productivity = maxHours > 0 ? clamp((hoursSaved / maxHours) * 100) : 0;

  const score = clamp(
    pertinence * 0.5 + productivity * 0.22 + ecoScore * 0.1 + (100 - riskScore) * 0.1 + (100 - deployScore) * 0.04 + p.confidence * 0.04,
  );

  const quality = clamp(p.confidence * 0.55 + pertinence * 0.45 + (key === "ia_gen" ? 6 : 0));
  const ux = key === "ia_gen" ? 84 : key === "hybride" ? 78 : key === "ia_legere" ? 68 : 60;

  return {
    key: key, name: p.name, icon: p.icon, score, hoursSaved,
    cost: levelFromScore(costScore), costScore,
    envImpact: levelFromScore(envScore), envScore, ecoScore,
    risk: levelFromScore(riskScore), riskScore,
    deploy: deployLabel(deployScore), deployScore,
    supervision: p.supervision, scalability: p.scalability, confidence: p.confidence,
    reco: p.reco, pros: p.pros, cons: p.cons,
    radar: [
      { axis: "Productivité", value: productivity },
      { axis: "Qualité", value: quality },
      { axis: "Sobriété", value: ecoScore },
      { axis: "Sécurité", value: 100 - riskScore },
      { axis: "Rapidité", value: 100 - deployScore },
      { axis: "Expérience", value: ux },
    ],
    impactMetier: clamp(pertinence * 0.6 + productivity * 0.4),
    sobriete: ecoScore,
    effort: deployScore,
    risqueY: riskScore,
  };
}

export function buildEvaluation(input: EvalInput): Evaluation {
  const key = input.scenario || detectScenario(input.description);
  const sc = SCENARIOS[key];

  const potentialHours = (input.volume * input.timePerTask) / 60;
  const savableHours = potentialHours * (input.savablePercent / 100);

  // 1er passage : heures pour normaliser la productivité
  const hoursByKey = SOLUTION_LIST.map((k) => {
    const p = SOLUTIONS[k];
    return Math.round(savableHours * p.capture * (0.75 + (input.automationLevel / 100) * 0.35));
  });
  const maxHours = Math.max(...hoursByKey, 1);

  const solutions: Solution[] = SOLUTION_LIST.map((k) => buildSolution(k, input, savableHours, maxHours));
  const recommended = [...solutions].sort((a, b) => b.score - a.score)[0];

  return {
    id: uid(),
    createdAt: new Date().toISOString(),
    title: input.name?.trim() || sc.title,
    subtitle: sc.subtitle,
    scenario: key,
    department: input.department?.trim() || "Direction métier",
    objective: input.objective?.trim() || "Réduire le temps de traitement sans perdre la qualité de service.",
    hypotheses: {
      volume: input.volume, timePerTask: input.timePerTask, savablePercent: input.savablePercent,
      automationLevel: input.automationLevel, durationWeeks: input.durationWeeks, budget: input.budget, precision: input.precision,
    },
    solutions,
    recommended: recommended.key,
    hoursSaved: recommended.hoursSaved,
    pertinence: recommended.score,
    effort: recommended.effort,
    riskLevel: riskLabelFor(recommended.riskScore),
    ecoScore: recommended.envScore,
    potential: clamp(recommended.score * 0.7 + (maxHours > 0 ? (recommended.hoursSaved / maxHours) * 100 : 0) * 0.3),
    mainReco: MAIN_RECO[key],
    whyReco: WHY_RECO[recommended.key],
    radar: recommended.radar,
    roadmap: buildRoadmap(SOLUTIONS[recommended.key].short),
    reportContext: sc.reportContext,
    hypothesisNote: `Estimations pédagogiques construites à partir d'hypothèses ajustables : ~${input.volume} demandes/mois, ~${input.timePerTask} min/demande, ${input.savablePercent} % de temps économisable.`,
  };
}

export function defaultHypothesesFor(key: ScenarioKey) {
  const sc = SCENARIOS[key];
  return { volume: sc.demoVolume, timePerTask: sc.demoTime, savablePercent: 28, automationLevel: 60, durationWeeks: 8, budget: 40, precision: 80 };
}

export function makeSeed(key: Exclude<ScenarioKey, "generique"> | "generique", over: Partial<Evaluation> & { id: string }, hyp?: Partial<EvalInput>): Evaluation {
  const sc = SCENARIOS[key];
  const d = defaultHypothesesFor(key);
  const base = buildEvaluation({
    name: sc.title, department: "Direction métier", processType: sc.processType, description: sc.title,
    objective: "Réduire le temps de traitement sans perdre la qualité de service.",
    scenario: key, priority: "Réduire les délais", digitalLevel: "Équilibré", validation: "Recommandée", sensitivity: sc.sensitivity,
    ...d, ...hyp,
  });
  return { ...base, ...over };
}
