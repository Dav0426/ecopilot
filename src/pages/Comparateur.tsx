import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GitCompare, ArrowRight } from "lucide-react";
import { Card, Button, Select, PageHeader, Badge, DemoNote } from "../components/ui";
import { ComparatorView } from "../components/Comparator";
import { loadEvals } from "../lib/storage";
import { SOLUTIONS } from "../data/solutions";

export default function Comparateur() {
  const nav = useNavigate();
  const list = useMemo(() => loadEvals(), []);
  const [id, setId] = useState(list[0]?.id ?? "");
  const current = list.find((e) => e.id === id) ?? list[0];

  if (!current) {
    return (
      <Card className="grid place-items-center p-16 text-center">
        <GitCompare className="mb-3 h-10 w-10 text-muted/50" />
        <p className="text-muted">Aucune évaluation à comparer pour le moment.</p>
        <Button variant="primary" className="mt-4" onClick={() => nav("/nouvelle")}>Créer une évaluation</Button>
      </Card>
    );
  }

  return (
    <div>
      <PageHeader
        title="Comparateur de solutions"
        subtitle="Visualisez côte à côte les quatre approches et leurs compromis pour un besoin donné."
        action={
          <div className="flex items-center gap-2">
            <Select value={id} onChange={(e) => setId(e.target.value)} className="w-auto min-w-[200px]">
              {list.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
            </Select>
            <Button variant="secondary" size="sm" onClick={() => nav(`/evaluation/${current.id}`)}>Ouvrir <ArrowRight className="h-4 w-4" /></Button>
          </div>
        }
      />

      <Card className="mb-5 flex flex-wrap items-center justify-between gap-3 border-accent/30 bg-accent/5 p-4">
        <div>
          <div className="text-sm text-muted">Besoin comparé</div>
          <div className="font-semibold text-ink">{current.title}</div>
        </div>
        <Badge tone="accent">Recommandée : {SOLUTIONS[current.recommended].short}</Badge>
      </Card>

      <ComparatorView evaluation={current} />
      <DemoNote className="mt-6 text-center" />
    </div>
  );
}
