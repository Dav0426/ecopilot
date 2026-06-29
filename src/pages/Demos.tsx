import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card, Button, Badge, PageHeader, DemoNote } from "../components/ui";
import { Icon } from "../components/Icon";
import { DEMO_CASES } from "../data/demo";

const riskTone = (r: string) => (r === "Faible" ? "success" : r === "Maîtrisable" ? "success" : r === "Modéré" ? "warning" : "danger");

export default function Demos() {
  const nav = useNavigate();
  return (
    <div>
      <PageHeader title="Cas de démonstration" subtitle="Quatre évaluations complètes, prêtes à explorer. Idéal pour découvrir EcoPilot en un clic." />
      <div className="grid gap-4 md:grid-cols-2">
        {DEMO_CASES.map((c) => (
          <Card key={c.id} className="flex flex-col p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent"><Icon name={c.icon} className="h-5 w-5" /></span>
              <Badge tone="accent">Score {c.score}</Badge>
            </div>
            <h3 className="text-lg font-bold text-ink">{c.title}</h3>
            <p className="mt-1 flex-1 text-sm text-muted">{c.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="chip">Reco : {c.solution}</span>
              <span className="chip">{c.gain}</span>
              <Badge tone={riskTone(c.risk) as never}>Risque {c.risk.toLowerCase()}</Badge>
            </div>
            <Button variant="primary" className="mt-5 w-full" onClick={() => nav(`/evaluation/${c.id}`)}>Ouvrir l'évaluation <ArrowRight className="h-4 w-4" /></Button>
          </Card>
        ))}
      </div>
      <DemoNote className="mt-6 text-center" />
    </div>
  );
}
