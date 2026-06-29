import { Lightbulb, Clock, Leaf } from "lucide-react";
import { Card, Badge, PageHeader, DemoNote } from "../components/ui";
import { HBars, Donut, C } from "../components/Charts";
import { INSIGHT_OF_WEEK, RECO_RATE, RISK_SPLIT, TOP_PROJECTS, GAIN_VS_SOBRIETY, AVG_HOURS, AVG_ECO } from "../data/demo";

export default function Insights() {
  return (
    <div>
      <PageHeader title="Insights" subtitle="Une lecture transversale des évaluations simulées pour orienter les choix technologiques." />

      <Card className="mb-5 border-accent/30 bg-accent/5 p-5">
        <div className="mb-1 flex items-center gap-2 text-accent"><Lightbulb className="h-5 w-5" /><h3 className="font-bold text-ink">Insight de la semaine</h3><Badge tone="accent">Nouveau</Badge></div>
        <p className="text-sm leading-relaxed text-ink">{INSIGHT_OF_WEEK}</p>
      </Card>

      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <Card className="flex items-center justify-between p-5">
          <div><div className="text-sm text-muted">Heures économisées (moyenne / mois)</div><div className="mt-1 text-3xl font-extrabold text-ink">{AVG_HOURS} h</div></div>
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-success/15 text-success"><Clock className="h-5 w-5" /></span>
        </Card>
        <Card className="flex items-center justify-between p-5">
          <div><div className="text-sm text-muted">Indice environnemental moyen (sobriété)</div><div className="mt-1 text-3xl font-extrabold text-ink">{AVG_ECO} / 100</div></div>
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent"><Leaf className="h-5 w-5" /></span>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-3 font-bold text-ink">Taux de recommandation par type de solution</h3>
          <HBars data={RECO_RATE} color={C.accent} suffix=" %" />
        </Card>
        <Card className="p-5">
          <h3 className="mb-2 font-bold text-ink">Répartition des niveaux de risque</h3>
          <Donut data={RISK_SPLIT} colors={[C.success, C.amber, C.danger]} />
        </Card>
        <Card className="p-5">
          <h3 className="mb-3 font-bold text-ink">Top 5 des projets les plus pertinents</h3>
          <HBars data={TOP_PROJECTS} color={C.violet} max={100} />
        </Card>
        <Card className="p-5">
          <h3 className="mb-1 font-bold text-ink">Comparatif gain / sobriété</h3>
          <p className="mb-3 text-xs text-muted">Gain de temps (h/mois) vs sobriété numérique (/100) par type de solution.</p>
          <div className="space-y-3">
            {GAIN_VS_SOBRIETY.map((g) => (
              <div key={g.name}>
                <div className="mb-1 flex items-center justify-between text-sm"><span className="text-ink">{g.name}</span><span className="text-muted">{g.gain} h · sobriété {g.sobriete}</span></div>
                <div className="flex gap-1">
                  <div className="h-2.5 rounded-full bg-success" style={{ width: `${(g.gain / 60) * 100}%` }} />
                  <div className="h-2.5 rounded-full bg-accent/60" style={{ width: `${(g.sobriete / 100) * 50}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <DemoNote className="mt-6 text-center" />
    </div>
  );
}
