import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Copy, Trash2, Download, ArrowRight, FolderKanban, Plus } from "lucide-react";
import { Card, Button, Badge, Input, Select, PageHeader } from "../components/ui";
import { loadEvals, deleteEval, upsertEval } from "../lib/storage";
import { SOLUTIONS } from "../data/solutions";
import { uid, formatDate, download } from "../lib/utils";
import type { Evaluation } from "../lib/types";

const riskTone = (r: string) => (r === "Faible" ? "success" : r === "Modéré" ? "warning" : "danger");

export default function Evaluations() {
  const nav = useNavigate();
  const [list, setList] = useState<Evaluation[]>(() => loadEvals());
  const [q, setQ] = useState("");
  const [sol, setSol] = useState("all");
  const [risk, setRisk] = useState("all");
  const [dept, setDept] = useState("all");
  const [sort, setSort] = useState("recent");

  const departments = useMemo(() => Array.from(new Set(list.map((e) => e.department))).filter(Boolean), [list]);

  const filtered = useMemo(() => {
    let r = list.filter((e) => {
      const mq = (e.title + e.department).toLowerCase().includes(q.toLowerCase());
      const ms = sol === "all" || e.recommended === sol;
      const mr = risk === "all" || e.riskLevel === risk;
      const md = dept === "all" || e.department === dept;
      return mq && ms && mr && md;
    });
    r = [...r].sort((x, y) => (sort === "score" ? y.pertinence - x.pertinence : +new Date(y.createdAt) - +new Date(x.createdAt)));
    return r;
  }, [list, q, sol, risk, dept, sort]);

  const remove = (id: string) => setList(deleteEval(id));
  const duplicate = (e: Evaluation) => setList(upsertEval({ ...e, id: uid(), title: `${e.title} (copie)`, createdAt: new Date().toISOString() }));
  const exportOne = (e: Evaluation) => download(`${e.title.replace(/\s+/g, "-").toLowerCase()}.json`, JSON.stringify(e, null, 2));

  return (
    <div>
      <PageHeader
        title="Mes évaluations"
        subtitle="Retrouvez, ouvrez et gérez vos évaluations (stockées localement)."
        action={<Button variant="primary" onClick={() => nav("/nouvelle")}><Plus className="h-4 w-4" /> Nouvelle évaluation</Button>}
      />

      <Card className="mb-5 p-4">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher…" className="pl-9" />
          </div>
          <Select value={sol} onChange={(e) => setSol(e.target.value)}>
            <option value="all">Toutes les solutions</option>
            <option value="regles">Règles simples</option>
            <option value="ia_legere">IA spécialisée légère</option>
            <option value="ia_gen">IA générative assistée</option>
            <option value="hybride">Approche hybride</option>
          </Select>
          <Select value={risk} onChange={(e) => setRisk(e.target.value)}>
            <option value="all">Tous les risques</option>
            <option value="Faible">Faible</option><option value="Modéré">Modéré</option><option value="Élevé">Élevé</option>
          </Select>
          <Select value={dept} onChange={(e) => setDept(e.target.value)}>
            <option value="all">Tous les départements</option>
            {departments.map((d) => <option key={d} value={d}>{d}</option>)}
          </Select>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-muted">{filtered.length} évaluation(s)</span>
          <Select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 w-auto">
            <option value="recent">Plus récentes</option>
            <option value="score">Score décroissant</option>
          </Select>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card className="grid place-items-center p-16 text-center">
          <FolderKanban className="mb-3 h-10 w-10 text-muted/50" />
          <p className="text-muted">Aucune évaluation ne correspond à votre recherche.</p>
        </Card>
      ) : (
        <div className="grid gap-3">
          {filtered.map((e) => (
            <Card key={e.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <button onClick={() => nav(`/evaluation/${e.id}`)} className="min-w-0 flex-1 rounded-lg text-left focus-ring">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="truncate font-semibold text-ink">{e.title}</h4>
                  <Badge tone="accent">{SOLUTIONS[e.recommended].short}</Badge>
                  <Badge tone={riskTone(e.riskLevel) as never}>Risque {e.riskLevel.toLowerCase()}</Badge>
                </div>
                <div className="mt-0.5 text-xs text-muted">{e.department} · {formatDate(e.createdAt)} · {e.hoursSaved} h/mois · Score {e.pertinence}</div>
              </button>
              <div className="flex items-center gap-1.5">
                <Button variant="ghost" size="sm" onClick={() => exportOne(e)} title="Exporter en JSON"><Download className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => duplicate(e)} title="Dupliquer"><Copy className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => remove(e.id)} title="Supprimer" className="hover:text-danger"><Trash2 className="h-4 w-4" /></Button>
                <Button variant="secondary" size="sm" onClick={() => nav(`/evaluation/${e.id}`)}>Ouvrir <ArrowRight className="h-3.5 w-3.5" /></Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
