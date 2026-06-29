import type { Evaluation } from "./types";
import { SEED_EVALS } from "../data/demo";

const KEY = "ecopilot.evaluations.v1";

export function loadEvals(): Evaluation[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(SEED_EVALS));
      return SEED_EVALS;
    }
    return JSON.parse(raw) as Evaluation[];
  } catch {
    return SEED_EVALS;
  }
}

export function saveEvals(list: Evaluation[]): void {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function upsertEval(e: Evaluation): Evaluation[] {
  const list = loadEvals();
  const idx = list.findIndex((x) => x.id === e.id);
  if (idx >= 0) list[idx] = e;
  else list.unshift(e);
  saveEvals(list);
  return list;
}

export function deleteEval(id: string): Evaluation[] {
  const list = loadEvals().filter((x) => x.id !== id);
  saveEvals(list);
  return list;
}

export function getEval(id: string): Evaluation | undefined {
  return loadEvals().find((x) => x.id === id);
}

export function resetDemo(): Evaluation[] {
  saveEvals(SEED_EVALS);
  return SEED_EVALS;
}

export function exportJSON(): string {
  return JSON.stringify(loadEvals(), null, 2);
}

export function importJSON(raw: string): { ok: boolean; count: number; error?: string } {
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return { ok: false, count: 0, error: "Le fichier doit contenir une liste d'évaluations." };
    const valid = data.filter((x) => x && typeof x.id === "string" && typeof x.title === "string" && Array.isArray(x.solutions));
    if (valid.length === 0) return { ok: false, count: 0, error: "Aucune évaluation valide trouvée." };
    saveEvals(valid as Evaluation[]);
    return { ok: true, count: valid.length };
  } catch {
    return { ok: false, count: 0, error: "Fichier JSON invalide." };
  }
}
