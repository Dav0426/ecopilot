import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown, Crown, ArrowLeftRight, Clock, ShieldAlert, Coins, Leaf, Rocket } from "lucide-react";
import type { Evaluation, Solution, SolutionKey } from "../lib/types";
import { Card, Button, Badge } from "./ui";
import { RadarBlock } from "./Charts";
import { Icon } from "./Icon";
import { cn } from "../lib/utils";

export const SOL_COLOR: Record<SolutionKey, string> = {
  regles: "#34d399", ia_legere: "#f5b13d", ia_gen: "#a78bfa", hybride: "#2ee0b0",
};
const levelTone = (l: string) => (l === "faible" ? "success" : l === "modéré" ? "warning" : "danger");

function MiniStat({ icon: I, label, value, tone }: { icon: any; label: string; value: string; tone?: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-surface2/40 px-2.5 py-1.5">
      <span className="flex items-center gap-1.5 text-xs text-muted"><I className="h-3.5 w-3.5" /> {label}</span>
      <span className={cn("text-xs font-semibold", tone ? `text-${tone}` : "text-ink")}>{value}</span>
    </div>
  );
}

export function SolutionCard({ s, recommended }: { s: Solution; recommended: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <Card className={cn("flex flex-col p-5 transition-all", recommended ? "border-accent/50 shadow-glow" : "")}>
      <div className="mb-3 flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: `${SOL_COLOR[s.key]}22`, color: SOL_COLOR[s.key] }}>
          <Icon name={s.icon} className="h-5 w-5" />
        </span>
        {recommended && <Badge tone="accent"><Crown className="h-3 w-3" /> Recommandée</Badge>}
      </div>
      <h3 className="font-bold leading-tight text-ink">{s.name}</h3>
      <div className="mt-2 flex items-end gap-1">
        <span className="text-3xl font-extrabold" style={{ color: SOL_COLOR[s.key] }}>{s.score}</span>
        <span className="mb-1 text-xs text-muted">/ 100</span>
      </div>

      <div className="mt-3 space-y-1.5">
        <MiniStat icon={Clock} label="Gain estimé" value={`${s.hoursSaved} h/mois`} tone="success" />
        <MiniStat icon={Coins} label="Coût" value={s.cost} tone={levelTone(s.cost)} />
        <MiniStat icon={Leaf} label="Impact indicatif" value={s.envImpact} tone={levelTone(s.envImpact)} />
        <MiniStat icon={ShieldAlert} label="Risque" value={s.risk} tone={levelTone(s.risk)} />
        <MiniStat icon={Rocket} label="Déploiement" value={s.deploy} />
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted">{s.reco}</p>

      <button onClick={() => setOpen((v) => !v)} className="mt-3 flex items-center justify-center gap-1 rounded-lg border border-line py-1.5 text-xs font-medium text-muted transition-colors hover:text-ink focus-ring">
        Voir le détail <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-3 overflow-hidden">
          <RadarBlock data={s.radar} color={SOL_COLOR[s.key]} />
          <div className="mt-2">
            <div className="mb-1 text-xs font-semibold text-success">Avantages</div>
            <ul className="space-y-1">{s.pros.map((p) => <li key={p} className="flex gap-1.5 text-xs text-muted"><Check className="mt-0.5 h-3 w-3 shrink-0 text-success" />{p}</li>)}</ul>
            <div className="mb-1 mt-2 text-xs font-semibold text-warning">Limites</div>
            <ul className="space-y-1">{s.cons.map((p) => <li key={p} className="flex gap-1.5 text-xs text-muted"><span className="mt-0.5 h-3 w-3 shrink-0 text-center text-warning">!</span>{p}</li>)}</ul>
            <div className="mt-2 flex items-center justify-between rounded-lg bg-surface2/40 px-2.5 py-1.5 text-xs">
              <span className="text-muted">Supervision humaine</span><span className="font-semibold text-ink">{s.supervision}</span>
            </div>
          </div>
        </motion.div>
      )}
    </Card>
  );
}

function Matrix({ title, xLabel, yLabel, solutions, get, recommended, highlight }: {
  title: string; xLabel: string; yLabel: string; solutions: Solution[];
  get: (s: Solution) => { x: number; y: number }; recommended: SolutionKey; highlight: boolean;
}) {
  const rec = solutions.find((s) => s.key === recommended)!;
  const recP = get(rec);
  return (
    <Card className="p-5">
      <h4 className="mb-3 font-semibold text-ink">{title}</h4>
      <div className="relative">
        <svg viewBox="0 0 100 100" className="aspect-square w-full rounded-xl bg-surface2/30">
          <line x1="50" y1="4" x2="50" y2="96" stroke="rgba(148,163,184,0.18)" strokeWidth="0.4" />
          <line x1="4" y1="50" x2="96" y2="50" stroke="rgba(148,163,184,0.18)" strokeWidth="0.4" />
          {highlight && solutions.filter((s) => s.key !== recommended).map((s) => {
            const p = get(s);
            return <motion.line key={s.key} x1={p.x} y1={100 - p.y} x2={recP.x} y2={100 - recP.y}
              stroke="hsl(var(--accent))" strokeWidth="0.4" strokeDasharray="2 2"
              initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.5 }} transition={{ duration: 0.7 }} />;
          })}
          {solutions.map((s) => {
            const p = get(s);
            const isRec = s.key === recommended;
            return (
              <g key={s.key}>
                <motion.circle cx={p.x} cy={100 - p.y} r={isRec && highlight ? 4 : 2.6} fill={SOL_COLOR[s.key]}
                  stroke="#0b1020" strokeWidth="0.5"
                  animate={{ r: isRec && highlight ? 4.5 : 2.6 }} />
              </g>
            );
          })}
        </svg>
        <span className="absolute -bottom-0.5 right-1 text-[10px] text-muted">{xLabel} →</span>
        <span className="absolute left-1 top-0 text-[10px] text-muted">↑ {yLabel}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {solutions.map((s) => (
          <span key={s.key} className="flex items-center gap-1 text-[11px] text-muted">
            <span className="h-2 w-2 rounded-full" style={{ background: SOL_COLOR[s.key] }} /> {s.name.split(" ").slice(0, 2).join(" ")}
          </span>
        ))}
      </div>
    </Card>
  );
}

export function ComparatorView({ evaluation }: { evaluation: Evaluation }) {
  const [highlight, setHighlight] = useState(false);
  const rec = evaluation.solutions.find((s) => s.key === evaluation.recommended)!;
  const ordered = [...evaluation.solutions].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {evaluation.solutions.map((s) => <SolutionCard key={s.key} s={s} recommended={s.key === evaluation.recommended} />)}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-bold text-ink">Matrices de décision</h3>
        <Button variant={highlight ? "primary" : "secondary"} size="sm" onClick={() => setHighlight((v) => !v)}>
          <ArrowLeftRight className="h-4 w-4" /> {highlight ? "Masquer les compromis" : "Comparer les compromis"}
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Matrix title="Impact métier × Sobriété numérique" xLabel="Impact métier" yLabel="Sobriété" solutions={evaluation.solutions}
          get={(s) => ({ x: s.impactMetier, y: s.sobriete })} recommended={evaluation.recommended} highlight={highlight} />
        <Matrix title="Effort de mise en œuvre × Niveau de risque" xLabel="Effort" yLabel="Risque" solutions={evaluation.solutions}
          get={(s) => ({ x: s.effort, y: s.risqueY })} recommended={evaluation.recommended} highlight={highlight} />
      </div>

      {highlight && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border-accent/30 bg-accent/5 p-5">
            <div className="mb-1 flex items-center gap-2 text-accent"><Crown className="h-5 w-5" /><h4 className="font-bold text-ink">Arbitrage recommandé : {rec.name}</h4></div>
            <p className="text-sm text-muted">
              {rec.name} obtient le meilleur score global ({rec.score}/100) en combinant un gain de {rec.hoursSaved} h/mois,
              un risque {rec.risk} et un impact indicatif {rec.envImpact}. À l'inverse, {ordered[ordered.length - 1].name.toLowerCase()} reste
              en retrait sur ce besoin précis : l'objectif est de choisir une technologie proportionnée, pas la plus avancée.
            </p>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
