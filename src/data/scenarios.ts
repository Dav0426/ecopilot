import type { ScenarioKey } from "../lib/types";

export interface ScenarioMeta {
  key: ScenarioKey;
  title: string;
  icon: string;
  short: string;
  subtitle: string;
  processType: string;
  reportContext: string;
  demoVolume: number;
  demoTime: number; // minutes / tâche
  sensitivity: "faible" | "modéré" | "élevé";
}

export const SCENARIOS: Record<ScenarioKey, ScenarioMeta> = {
  tri: {
    key: "tri",
    title: "Tri de demandes clients",
    icon: "Inbox",
    short: "Tri de demandes clients",
    subtitle: "Une approche hybride offre le meilleur compromis entre productivité, qualité de service et maîtrise des risques.",
    processType: "Traitement de demandes entrantes",
    reportContext: "Le service client reçoit un volume important de demandes à lire, qualifier, router et traiter, avec un mélange de cas simples et de cas nécessitant une expertise humaine.",
    demoVolume: 1800, demoTime: 7, sensitivity: "modéré",
  },
  factures: {
    key: "factures",
    title: "Validation de factures",
    icon: "ReceiptText",
    short: "Validation de factures",
    subtitle: "Un processus structuré et répétitif, bien adapté à une IA spécialisée encadrée par des contrôles.",
    processType: "Contrôle et validation documentaire",
    reportContext: "La validation des factures fournisseurs repose sur des contrôles répétitifs sur des documents structurés, avec un enjeu de fiabilité et de traçabilité.",
    demoVolume: 1200, demoTime: 9, sensitivity: "modéré",
  },
  assistant: {
    key: "assistant",
    title: "Assistant de connaissances interne",
    icon: "BookOpen",
    short: "Assistant de connaissances",
    subtitle: "Des contenus variés et non structurés où l'IA générative assistée apporte une vraie valeur, sous supervision.",
    processType: "Recherche et assistance documentaire",
    reportContext: "Les collaborateurs cherchent des informations dispersées dans des procédures et documents internes ; les contenus sont variés et peu structurés.",
    demoVolume: 900, demoTime: 12, sensitivity: "faible",
  },
  rh: {
    key: "rh",
    title: "Gestion de demandes RH",
    icon: "Users",
    short: "Demandes RH",
    subtitle: "Un mélange de demandes structurées et de cas particuliers qui appelle une approche hybride avec validation humaine.",
    processType: "Traitement de demandes internes",
    reportContext: "Le service RH traite des demandes variées (congés, contrats, onboarding) mêlant cas simples et situations sensibles nécessitant un regard humain.",
    demoVolume: 700, demoTime: 10, sensitivity: "élevé",
  },
  generique: {
    key: "generique",
    title: "Processus interne",
    icon: "Workflow",
    short: "Processus interne",
    subtitle: "Un processus à fort volume et faible complexité, où une automatisation simple capte l'essentiel du gain.",
    processType: "Processus interne répétitif",
    reportContext: "Le processus analysé est répétitif et structuré, avec un volume élevé de demandes simples et peu de cas complexes.",
    demoVolume: 800, demoTime: 6, sensitivity: "faible",
  },
};

export const SCENARIO_LIST = (["tri", "factures", "assistant", "rh"] as ScenarioKey[]).map((k) => SCENARIOS[k]);

export const EXAMPLE_DESCRIPTION =
  "Chaque mois, le service client reçoit de nombreux e-mails. Les collaborateurs doivent lire chaque demande, identifier son sujet, la transférer au bon service et rédiger une première réponse. Certaines demandes sont simples, d'autres nécessitent une expertise humaine. Nous voulons réduire le temps de tri et améliorer le délai de réponse.";
