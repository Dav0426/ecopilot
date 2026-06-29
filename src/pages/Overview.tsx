import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Lightbulb, CheckCircle2, Circle, Leaf } from "lucide-react";
import { Card, Button, Badge, DemoNote } from "../components/ui";
import { Icon } from "../components/Icon";
import { Donut, C } from "../components/Charts";
import { KPIS, RECO_OF_MOMENT, SOLUTION_DISTRIBUTION, RECENT_EVALS, DECISIONS } from "../data/demo";

const tagTone = (t: string) => (t === "Impact élevé" ? "success" : t === "Quick win" ? "accent" : "warning");

export default function Overview() {
  const nav = useNavigate();
  const [done, setDone] = useState<Set<number>>(new Set());

  return (
    <div className="space-y-6">
      <Card className="relative overflow-hidden p-7 md:p-9">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-amber/10 blur-3xl" />
        <div className="relative max-w-2xl">
          <Badge tone="accent"><Leaf className="h-3 w-3" /> AI &amp; Digital Sustainability Studio</Badge>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-4xl">Choisir la bonne technologie pour le bon usage</h1>
          <p className="mt-3 text-muted">Comparez l'impact, l'effort, les risques et la sobriété de vos projets de digitalisation et d'intelligence artificielle.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="primary" size="lg" onClick={() => nav("/nouvelle")}>Évaluer un nouveau besoin <ArrowRight className="h-4 w-4" /></Button>
            <Button variant="secondary" size="lg" onClick={() => nav("/demos")}>Explorer les démonstrations</Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((k) => (
          <Card key={k.key} className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">{k.label}</span>
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent"><Icon name={k.icon} className="h-4 w-4" /></span>
            </div>
            <div className="mt-2 text-3xl font-extrabold text-ink">{k.value}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="border-accent/30 bg-accent/5 p-6 lg:col-span-3">
          <div className="mb-2 flex items-center gap-2 text-accent"><Lightbulb className="h-5 w-5" /><h3 className="font-bold">Recommandation du moment</h3></div>
          <h4 className="text-lg font-semibold text-ink">{RECO_OF_MOMENT.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-muted">{RECO_OF_MOMENT.text}</p>
        </Card>
        <Card className="p-5 lg:col-span-2">
          <h3 className="mb-2 font-bold text-ink">Répartition des solutions recommandées</h3>
          <Donut data={SOLUTION_DISTRIBUTION} colors={[C.success, C.amber, C.violet, C.accent]} />
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-3">
          <h3 className="mb-3 font-bold text-ink">Évaluations récentes</h3>
          <div className="space-y-2">
            {RECENT_EVALS.map((e) => (
              <button key={e.id} onClick={() => nav(`/evaluation/${e.id}`)} className="flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-surface2/30 px-4 py-3 text-left transition-all hover:border-accent/40 focus-ring">
                <div>
                  <div className="font-medium text-ink">{e.name}</div>
                  <div className="text-xs text-muted">{e.solution}</div>
                </div>
                <div className="flex items-center gap-2"><Badge tone={tagTone(e.tag) as never}>{e.tag}</Badge><ArrowRight className="h-4 w-4 text-muted" /></div>
              </button>
            ))}
          </div>
        </Card>
        <Card className="p-5 lg:col-span-2">
          <h3 className="mb-3 font-bold text-ink">Décisions à prendre</h3>
          <div className="space-y-2">
            {DECISIONS.map((d, i) => {
              const checked = done.has(i);
              return (
                <button key={i} onClick={() => setDone((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; })}
                  className="flex w-full items-start gap-2.5 rounded-xl px-2 py-2 text-left text-sm transition-colors hover:bg-surface2/40 focus-ring">
                  {checked ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted" />}
                  <span className={checked ? "text-muted line-through" : "text-ink"}>{d}</span>
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      <DemoNote className="text-center" />
    </div>
  );
}
