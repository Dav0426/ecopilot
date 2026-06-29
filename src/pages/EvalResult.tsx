import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Save, Copy, Download, Plus, Cpu, Clock, Target, Gauge as GaugeIcon, ShieldAlert, Leaf,
  Lightbulb, Printer, CheckCircle2, Sparkles, HelpCircle, ListChecks,
} from "lucide-react";
import { Card, Button, Badge, Tabs, TabsList, TabTrigger, TabPanel, DemoNote } from "../components/ui";
import { Gauge, RadarBlock, ColoredBars } from "../components/Charts";
import { ComparatorView, SOL_COLOR } from "../components/Comparator";
import { Roadmap } from "../components/Roadmap";
import { Icon } from "../components/Icon";
import { getEval, upsertEval } from "../lib/storage";
import { uid, formatDate } from "../lib/utils";
import type { Evaluation, Solution } from "../lib/types";

const RESP_SECTIONS = [
  { title: "Sobriété numérique", text: "Privilégier la solution la plus simple capable de répondre au besoin, pour limiter la consommation de ressources et l'empreinte du traitement." },
  { title: "Données et confidentialité", text: "Limiter les données utilisées au strict nécessaire et éviter tout usage de données réelles dans le mode démonstration." },
  { title: "Qualité et fiabilité", text: "Mesurer la qualité des réponses, encadrer les cas ambigus et prévoir des contrôles avant toute action sensible." },
  { title: "Validation humaine", text: "Conserver une intervention humaine sur les décisions sensibles ou à fort enjeu pour le client." },
  { title: "Gouvernance et suivi", text: "Documenter les règles, suivre les indicateurs et comparer les résultats réels aux estimations pour ajuster la décision." },
];
const GARDE_FOUS = [
  "Limiter les données utilisées au strict nécessaire",
  "Éviter l'envoi automatique de réponses sensibles",
  "Mettre en place une validation humaine",
  "Tester les réponses sur un échantillon pilote",
  "Documenter les règles de décision",
  "Mesurer les gains réels après déploiement",
];
const QUESTIONS = [
  "Le besoin nécessite-t-il réellement une IA générative ?",
  "Les données sont-elles sensibles ?",
  "Les réponses doivent-elles être validées ?",
  "La solution peut-elle être arrêtée ou corrigée facilement ?",
  "Les utilisateurs comprennent-ils les limites de l'outil ?",
];
const SUCCESS_CRITERIA = ["Taux d'adoption", "Temps réellement économisé", "Qualité des réponses", "Taux de validation humaine", "Satisfaction des utilisateurs", "Incidents détectés"];

export default function EvalResult() {
  const { id } = useParams();
  const nav = useNavigate();
  const [e] = useState<Evaluation | undefined>(() => (id ? getEval(id) : undefined));
  const [tab, setTab] = useState("synthese");
  const [toast, setToast] = useState("");

  if (!e) {
    return (
      <Card className="grid place-items-center p-16 text-center">
        <p className="text-muted">Évaluation introuvable.</p>
        <Button variant="primary" className="mt-4" onClick={() => nav("/nouvelle")}>Lancer une évaluation</Button>
      </Card>
    );
  }

  const rec = e.solutions.find((s) => s.key === e.recommended) as Solution;
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const save = () => { upsertEval(e); flash("Évaluation enregistrée ✓"); };
  const duplicate = () => {
    const copy: Evaluation = { ...e, id: uid(), title: `${e.title} (copie)`, createdAt: new Date().toISOString() };
    upsertEval(copy);
    nav(`/evaluation/${copy.id}`);
  };

  const synth = [
    { label: "Solution recommandée", value: rec.name, icon: Cpu, big: false },
    { label: "Heures économisées estimées", value: `${e.hoursSaved} h / mois`, icon: Clock, big: true, tone: "success" },
    { label: "Score de pertinence", value: `${e.pertinence} / 100`, icon: Target, big: true, tone: "accent" },
    { label: "Effort de mise en œuvre", value: `${e.effort} / 100`, icon: GaugeIcon, big: true, tone: "amber" },
    { label: "Niveau de risque", value: e.riskLevel, icon: ShieldAlert, big: true, tone: e.riskLevel === "Élevé" ? "danger" : e.riskLevel === "Modéré" ? "warning" : "success" },
    { label: "Indice environnemental (impact)", value: `${e.ecoScore} / 100`, icon: Leaf, big: true, tone: "violet" },
  ] as const;

  const impactBars = e.solutions.map((s) => ({ name: s.name.split(" ").slice(0, 2).join(" "), value: s.envScore, color: SOL_COLOR[s.key] }));

  return (
    <div className="space-y-6">
      {toast && <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-success/40 bg-success/15 px-4 py-2.5 text-sm font-medium text-success shadow-card animate-in">{toast}</div>}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-accent">Évaluation terminée</div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink md:text-3xl">{e.title}</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">{e.subtitle}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge tone="accent">Recommandation prioritaire</Badge>
            <Badge tone="violet">Validation humaine {rec.supervision}</Badge>
            <Badge tone={e.riskLevel === "Élevé" ? "danger" : "success"}>Impact maîtrisable</Badge>
            <Badge>{e.department}</Badge>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={() => setTab("rapport")}><Download className="h-4 w-4" /> Exporter le rapport</Button>
          <Button variant="secondary" size="sm" onClick={save}><Save className="h-4 w-4" /> Enregistrer</Button>
          <Button variant="secondary" size="sm" onClick={duplicate}><Copy className="h-4 w-4" /> Dupliquer</Button>
          <Button variant="outline" size="sm" onClick={() => nav("/nouvelle")}><Plus className="h-4 w-4" /> Nouvelle</Button>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabTrigger value="synthese">Synthèse</TabTrigger>
          <TabTrigger value="comparateur">Comparateur</TabTrigger>
          <TabTrigger value="impact">Impact responsable</TabTrigger>
          <TabTrigger value="plan">Plan de déploiement</TabTrigger>
          <TabTrigger value="rapport">Rapport</TabTrigger>
        </TabsList>

        <div className="mt-5">
          {/* SYNTHÈSE */}
          <TabPanel value="synthese">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {synth.map((c) => (
                <Card key={c.label} className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">{c.label}</span>
                    <c.icon className={`h-4 w-4 ${"tone" in c && c.tone ? `text-${c.tone}` : "text-accent"}`} />
                  </div>
                  <div className={`mt-2 font-extrabold text-ink ${c.big ? "text-2xl" : "text-lg leading-tight"}`}>{c.value}</div>
                </Card>
              ))}
            </div>

            <Card className="mt-4 border-accent/30 bg-accent/5 p-5">
              <div className="mb-1 flex items-center gap-2 text-accent"><Lightbulb className="h-5 w-5" /><h3 className="font-bold text-ink">Recommandation principale</h3></div>
              <p className="text-sm leading-relaxed text-muted">{e.mainReco}</p>
            </Card>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <Card className="p-5">
                <h3 className="mb-1 font-bold text-ink">Potentiel global du projet</h3>
                <p className="mb-2 text-xs text-muted">{e.hypothesisNote}</p>
                <Gauge value={e.potential} />
              </Card>
              <Card className="p-5">
                <h3 className="mb-3 font-bold text-ink">Profil de la solution recommandée</h3>
                <RadarBlock data={e.radar} />
              </Card>
            </div>

            <Card className="mt-4 p-5">
              <div className="mb-3 flex items-center gap-2 text-violet"><Sparkles className="h-5 w-5" /><h3 className="font-bold text-ink">Pourquoi cette recommandation ?</h3></div>
              <div className="grid gap-3 sm:grid-cols-3">
                {e.whyReco.map((w) => (
                  <div key={w} className="flex items-start gap-2 rounded-xl border border-line bg-surface2/30 p-3 text-sm text-muted"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />{w}</div>
                ))}
              </div>
            </Card>
            <DemoNote className="mt-4 text-center" />
          </TabPanel>

          {/* COMPARATEUR */}
          <TabPanel value="comparateur"><ComparatorView evaluation={e} /></TabPanel>

          {/* IMPACT RESPONSABLE */}
          <TabPanel value="impact">
            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="flex flex-col items-center justify-center p-5 text-center">
                <h3 className="mb-1 font-bold text-ink">Eco Score</h3>
                <Gauge value={rec.ecoScore} label="sobriété / 100" />
                <p className="mt-1 px-2 text-[11px] leading-relaxed text-muted">Estimation relative basée sur la complexité de la solution, le volume traité et les hypothèses du mode démonstration.</p>
              </Card>
              <Card className="p-5 lg:col-span-2">
                <h3 className="mb-3 font-bold text-ink">Impact environnemental indicatif par solution</h3>
                <ColoredBars data={impactBars} />
                <p className="mt-1 text-[11px] text-muted">Plus la barre est longue, plus l'impact indicatif est élevé.</p>
              </Card>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RESP_SECTIONS.map((s, i) => (
                <Card key={s.title} className="p-5">
                  <div className="mb-1 flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-accent/15 text-xs font-bold text-accent">{i + 1}</span><h4 className="font-semibold text-ink">{s.title}</h4></div>
                  <p className="text-sm leading-relaxed text-muted">{s.text}</p>
                </Card>
              ))}
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <Card className="p-5">
                <h3 className="mb-3 font-bold text-ink">Garde-fous recommandés</h3>
                <ul className="space-y-2">{GARDE_FOUS.map((g) => <li key={g} className="flex items-start gap-2 text-sm text-muted"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />{g}</li>)}</ul>
              </Card>
              <Card className="p-5">
                <div className="mb-3 flex items-center gap-2"><HelpCircle className="h-5 w-5 text-amber" /><h3 className="font-bold text-ink">Questions à se poser avant déploiement</h3></div>
                <ul className="space-y-2">{QUESTIONS.map((q) => <li key={q} className="flex items-start gap-2 text-sm text-muted"><span className="mt-0.5 text-amber">?</span>{q}</li>)}</ul>
              </Card>
            </div>
            <DemoNote className="mt-4 text-center" />
          </TabPanel>

          {/* PLAN DE DÉPLOIEMENT */}
          <TabPanel value="plan">
            <h3 className="mb-4 font-bold text-ink">Plan de déploiement 30 / 60 / 90 jours</h3>
            <Roadmap phases={e.roadmap} />
            <Card className="mt-4 p-5">
              <div className="mb-3 flex items-center gap-2"><ListChecks className="h-5 w-5 text-accent" /><h3 className="font-bold text-ink">Critères de réussite</h3></div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {SUCCESS_CRITERIA.map((c) => <span key={c} className="flex items-center gap-2 rounded-xl border border-line bg-surface2/30 px-3 py-2 text-sm text-muted"><CheckCircle2 className="h-4 w-4 text-success" />{c}</span>)}
              </div>
            </Card>
          </TabPanel>

          {/* RAPPORT */}
          <TabPanel value="rapport">
            <div className="mb-4 flex justify-end">
              <Button variant="primary" size="sm" onClick={() => window.print()}><Printer className="h-4 w-4" /> Imprimer / Exporter en PDF</Button>
            </div>
            <Card className="p-0">
              <div id="print-report" className="space-y-6 p-7 md:p-10">
                <header className="border-b border-line pb-4">
                  <div className="flex items-center gap-2 text-accent"><Icon name={rec.icon} className="h-4 w-4" /><span className="text-xs font-semibold uppercase tracking-widest">EcoPilot · AI &amp; Digital Sustainability Studio</span></div>
                  <h2 className="mt-2 text-2xl font-extrabold text-ink">Rapport d'évaluation d'une solution numérique responsable</h2>
                  <p className="text-sm text-muted">{e.title} · {e.department} · {formatDate(e.createdAt)}</p>
                </header>

                <Section title="Contexte">{e.reportContext}</Section>
                <Section title="Besoin analysé">{e.objective}</Section>
                <Section title="Hypothèses utilisées">{e.hypothesisNote}</Section>

                <div>
                  <H3>Options comparées</H3>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {e.solutions.map((s) => (
                      <div key={s.key} className="rounded-xl border border-line bg-surface2/40 p-3">
                        <div className="text-xs text-muted">{s.name.split(" ").slice(0, 2).join(" ")}</div>
                        <div className="text-lg font-extrabold text-ink">{s.score}<span className="text-xs text-muted"> /100</span></div>
                        <div className="text-[11px] text-muted">{s.hoursSaved} h · risque {s.risk}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <Section title="Solution recommandée">{rec.name} — {e.mainReco}</Section>
                <List title="Bénéfices attendus" items={[`Gain estimé de ${e.hoursSaved} h/mois`, ...e.whyReco]} />
                <List title="Risques et garde-fous" items={GARDE_FOUS} />

                <div>
                  <H3>Indicateurs d'impact</H3>
                  <ul className="space-y-1 text-sm text-muted">
                    <li>Score de pertinence : <b className="text-ink">{e.pertinence}/100</b></li>
                    <li>Effort de mise en œuvre : <b className="text-ink">{e.effort}/100</b></li>
                    <li>Niveau de risque : <b className="text-ink">{e.riskLevel}</b></li>
                    <li>Indice environnemental (impact) : <b className="text-ink">{e.ecoScore}/100</b> · Eco Score (sobriété) : <b className="text-success">{rec.ecoScore}/100</b></li>
                  </ul>
                </div>

                <div>
                  <H3>Plan de déploiement</H3>
                  <ul className="space-y-1.5 text-sm text-muted">
                    {e.roadmap.map((p) => <li key={p.range}><b className="text-ink">{p.range} :</b> {p.goal} — {p.actions.slice(0, 2).join(", ")}…</li>)}
                  </ul>
                </div>

                <Section title="Limites de l'évaluation">Mode démonstration : les résultats reposent sur des scénarios locaux et des hypothèses pédagogiques ajustables. EcoPilot ne calcule pas de véritables émissions carbone et ne traite aucune donnée d'entreprise réelle.</Section>
                <Section title="Prochaines étapes">Valider les hypothèses avec les équipes métier, lancer un pilote restreint, mesurer les gains réels et ajuster la décision avant tout déploiement à grande échelle.</Section>
              </div>
            </Card>
          </TabPanel>
        </div>
      </Tabs>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <div><H3>{title}</H3><p className="text-sm leading-relaxed text-muted">{children}</p></div>;
}
function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-1.5 text-sm font-bold uppercase tracking-wide text-accent">{children}</h3>;
}
function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <H3>{title}</H3>
      <ul className="space-y-1 text-sm text-muted">{items.map((i) => <li key={i} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />{i}</li>)}</ul>
    </div>
  );
}
