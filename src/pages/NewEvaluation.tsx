import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Wand2, Check, Sparkles, Target, Layers, Shield, ClipboardList, Search } from "lucide-react";
import { Card, Button, Badge, Input, Textarea, Select, Field, Slider, Progress, DemoNote } from "../components/ui";
import { Icon } from "../components/Icon";
import { SCENARIO_LIST, SCENARIOS, EXAMPLE_DESCRIPTION } from "../data/scenarios";
import { detectScenario, buildEvaluation } from "../lib/engine";
import { upsertEval } from "../lib/storage";
import { cn } from "../lib/utils";
import type { Level, ScenarioKey } from "../lib/types";

const PRIORITIES = ["Réduire les délais", "Réduire les coûts", "Améliorer la qualité", "Améliorer l'expérience collaborateur", "Réduire les erreurs", "Réduire l'impact environnemental"];
const DIGITAL = ["Minimaliste", "Équilibré", "Avancé"] as const;
const VALIDATION = ["Obligatoire", "Recommandée", "Facultative"] as const;
const SENSITIVITY: Level[] = ["faible", "modéré", "élevé"];
const GEN_STEPS = [
  { label: "Analyse du besoin", icon: Search },
  { label: "Évaluation des options", icon: Layers },
  { label: "Estimation des gains", icon: Target },
  { label: "Analyse des risques", icon: Shield },
  { label: "Construction de la recommandation", icon: Sparkles },
];

export default function NewEvaluation() {
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [genStep, setGenStep] = useState(-1);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("Relation client");
  const [processType, setProcessType] = useState("Traitement de demandes entrantes");
  const [description, setDescription] = useState("");
  const [objective, setObjective] = useState("Réduire le temps de traitement sans perdre la qualité de service.");
  const [scenario, setScenario] = useState<ScenarioKey>("generique");
  const [priority, setPriority] = useState(PRIORITIES[0]);
  const [digitalLevel, setDigitalLevel] = useState<(typeof DIGITAL)[number]>("Équilibré");
  const [validation, setValidation] = useState<(typeof VALIDATION)[number]>("Recommandée");
  const [sensitivity, setSensitivity] = useState<Level>("modéré");
  const [volume, setVolume] = useState(800);
  const [timePerTask, setTimePerTask] = useState(8);
  const [savablePercent, setSavable] = useState(28);
  const [automationLevel, setAutomation] = useState(60);
  const [durationWeeks, setDuration] = useState(8);
  const [budget, setBudget] = useState(40);
  const [precision, setPrecision] = useState(80);

  useEffect(() => {
    if (description.trim().length > 12) setScenario(detectScenario(description));
  }, [description]);

  function loadExample() {
    setName("Tri des demandes clients");
    setDepartment("Relation client");
    setProcessType("Traitement de demandes entrantes");
    setObjective("Réduire le temps de tri et améliorer le délai de réponse.");
    setDescription(EXAMPLE_DESCRIPTION);
    setVolume(1800); setTimePerTask(7); setSavable(26);
  }

  function generate() {
    setGenStep(0);
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      if (i >= GEN_STEPS.length) {
        clearInterval(timer);
        const e = buildEvaluation({ name, department, processType, description, objective, scenario, priority, digitalLevel, validation, sensitivity, volume, timePerTask, savablePercent, automationLevel, durationWeeks, budget, precision });
        upsertEval(e);
        setTimeout(() => nav(`/evaluation/${e.id}`), 450);
      } else setGenStep(i);
    }, 640);
  }

  if (genStep >= 0) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <Card className="w-full max-w-md p-8">
          <div className="mb-6 flex items-center gap-2 text-accent"><Sparkles className="h-5 w-5" /><h2 className="text-lg font-bold text-ink">Comparaison des solutions…</h2></div>
          <div className="space-y-3">
            {GEN_STEPS.map((g, i) => {
              const state = i < genStep ? "done" : i === genStep ? "active" : "todo";
              return (
                <motion.div key={g.label} animate={{ opacity: state === "todo" ? 0.4 : 1 }} className="flex items-center gap-3">
                  <span className={cn("grid h-9 w-9 place-items-center rounded-xl", state === "done" ? "bg-success/20 text-success" : state === "active" ? "bg-accent/20 text-accent" : "bg-surface2 text-muted")}>
                    {state === "done" ? <Check className="h-4 w-4" /> : <g.icon className={cn("h-4 w-4", state === "active" && "animate-pulse")} />}
                  </span>
                  <span className={cn("text-sm", state === "todo" ? "text-muted" : "text-ink")}>{g.label}</span>
                </motion.div>
              );
            })}
          </div>
          <Progress value={(genStep / GEN_STEPS.length) * 100} className="mt-6" />
        </Card>
      </div>
    );
  }

  const STEP_LABELS = ["Décrire le besoin", "Cas de référence", "Priorités", "Hypothèses"];

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">Nouvelle évaluation</h1>
        <p className="mt-1 text-sm text-muted">Décrivez le besoin, choisissez un cas, fixez vos priorités et ajustez les hypothèses.</p>
      </div>

      <div className="mb-6 flex items-center gap-2">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors", s <= step ? "bg-accent text-[#042820]" : "bg-surface2 text-muted")}>{s}</span>
            <span className={cn("hidden text-xs lg:block", s === step ? "font-semibold text-ink" : "text-muted")}>{STEP_LABELS[s - 1]}</span>
            {s < 4 && <span className={cn("h-px flex-1", s < step ? "bg-accent" : "bg-line")} />}
          </div>
        ))}
      </div>

      <Card className="p-6">
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-ink">Décrire le besoin</h2>
              <Button variant="secondary" size="sm" onClick={loadExample}><Wand2 className="h-4 w-4" /> Charger un exemple</Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nom du projet"><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex : Tri des demandes clients" /></Field>
              <Field label="Département concerné"><Input value={department} onChange={(e) => setDepartment(e.target.value)} /></Field>
              <Field label="Type de processus"><Input value={processType} onChange={(e) => setProcessType(e.target.value)} /></Field>
              <Field label="Objectif principal"><Input value={objective} onChange={(e) => setObjective(e.target.value)} /></Field>
              <Field label="Demandes / tâches par mois"><Input type="number" value={volume} onChange={(e) => setVolume(+e.target.value)} /></Field>
              <Field label="Temps moyen par demande (min)"><Input type="number" value={timePerTask} onChange={(e) => setTimePerTask(+e.target.value)} /></Field>
              <Field label="Présence de données sensibles">
                <Select value={sensitivity} onChange={(e) => setSensitivity(e.target.value as Level)}>
                  <option value="faible">Faible</option><option value="modéré">Modérée</option><option value="élevé">Élevée</option>
                </Select>
              </Field>
              <Field label="Niveau de contrôle humain souhaité">
                <Select value={validation} onChange={(e) => setValidation(e.target.value as never)}>
                  {VALIDATION.map((v) => <option key={v} value={v}>{v}</option>)}
                </Select>
              </Field>
            </div>
            <Field label="Description détaillée" hint="Le cas de référence est détecté automatiquement à partir de votre description.">
              <Textarea rows={5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Décrivez le besoin et le processus actuel…" />
            </Field>
            {description.trim().length > 12 && (
              <Badge tone="accent"><Sparkles className="h-3 w-3" /> Cas détecté : {SCENARIOS[scenario].title}</Badge>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="mb-1 font-bold text-ink">Choisir un cas de référence</h2>
            <p className="mb-4 text-sm text-muted">Le cas guide la simulation. Le cas suggéré est pré-sélectionné.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {SCENARIO_LIST.map((s) => {
                const active = scenario === s.key;
                return (
                  <button key={s.key} onClick={() => { setScenario(s.key); setVolume(s.demoVolume); setTimePerTask(s.demoTime); setSensitivity(s.sensitivity); }}
                    className={cn("rounded-2xl border p-4 text-left transition-all focus-ring", active ? "border-accent bg-accent/10 shadow-glow" : "border-line bg-surface hover:border-accent/40")}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className={cn("grid h-10 w-10 place-items-center rounded-xl", active ? "bg-accent/20 text-accent" : "bg-surface2 text-muted")}><Icon name={s.icon} className="h-5 w-5" /></span>
                      {active && <Check className="h-5 w-5 text-accent" />}
                    </div>
                    <h3 className="font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1 text-xs text-muted">{s.processType}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge>~{s.demoVolume}/mois</Badge>
                      <Badge tone={s.sensitivity === "élevé" ? "danger" : s.sensitivity === "modéré" ? "warning" : "success"}>Sensibilité {s.sensitivity}</Badge>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-bold text-ink">Choisir les priorités</h2>
            <div>
              <span className="mb-2 block text-sm font-medium text-ink">Priorité principale</span>
              <div className="grid gap-2 sm:grid-cols-2">
                {PRIORITIES.map((o) => (
                  <button key={o} onClick={() => setPriority(o)} className={cn("rounded-xl border px-3 py-2.5 text-left text-sm transition-all focus-ring", priority === o ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:text-ink")}>{o}</button>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <span className="mb-2 block text-sm font-medium text-ink">Niveau de digitalisation</span>
                <div className="flex flex-col gap-2">{DIGITAL.map((l) => <button key={l} onClick={() => setDigitalLevel(l)} className={cn("rounded-xl border px-3 py-2 text-sm transition-all focus-ring", digitalLevel === l ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:text-ink")}>{l}</button>)}</div>
              </div>
              <div>
                <span className="mb-2 block text-sm font-medium text-ink">Validation humaine</span>
                <div className="flex flex-col gap-2">{VALIDATION.map((l) => <button key={l} onClick={() => setValidation(l)} className={cn("rounded-xl border px-3 py-2 text-sm transition-all focus-ring", validation === l ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:text-ink")}>{l}</button>)}</div>
              </div>
              <div>
                <span className="mb-2 block text-sm font-medium text-ink">Données sensibles</span>
                <div className="flex flex-col gap-2">{SENSITIVITY.map((l) => <button key={l} onClick={() => setSensitivity(l)} className={cn("rounded-xl border px-3 py-2 text-sm capitalize transition-all focus-ring", sensitivity === l ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:text-ink")}>{l}</button>)}</div>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <h2 className="font-bold text-ink">Ajuster les hypothèses</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Slider label="Volume mensuel" value={volume} min={50} max={5000} step={50} onChange={setVolume} />
              <Slider label="Temps économisable potentiel" value={savablePercent} min={5} max={80} unit=" %" onChange={setSavable} />
              <Slider label="Niveau d'automatisation" value={automationLevel} min={0} max={100} unit=" %" onChange={setAutomation} />
              <Slider label="Durée estimée du projet" value={durationWeeks} min={2} max={26} unit=" sem." onChange={setDuration} />
              <Slider label="Budget indicatif" value={budget} min={5} max={200} unit=" k€" onChange={setBudget} />
              <Slider label="Niveau de précision attendu" value={precision} min={50} max={99} unit=" %" onChange={setPrecision} />
            </div>
            <div className="flex items-start gap-2 rounded-xl border border-amber/30 bg-amber/5 p-3 text-xs text-muted">
              <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
              Les valeurs affichées sont utilisées uniquement pour une simulation locale et peuvent être ajustées à tout moment.
            </div>
            <DemoNote />
          </div>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <Button variant="ghost" onClick={() => (step > 1 ? setStep(step - 1) : nav("/"))}><ArrowLeft className="h-4 w-4" /> {step > 1 ? "Précédent" : "Annuler"}</Button>
          {step < 4 ? (
            <Button variant="primary" onClick={() => setStep(step + 1)}>Continuer <ArrowRight className="h-4 w-4" /></Button>
          ) : (
            <Button variant="primary" onClick={generate}><Sparkles className="h-4 w-4" /> Comparer les solutions</Button>
          )}
        </div>
      </Card>
    </div>
  );
}
