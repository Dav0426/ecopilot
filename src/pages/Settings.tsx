import { useRef, useState } from "react";
import { Sun, Moon, RotateCcw, Sparkles, Download, Upload, Zap, User, SlidersHorizontal } from "lucide-react";
import { Card, Button, Badge, Select, PageHeader } from "../components/ui";
import { useTheme } from "../components/ThemeProvider";
import { resetDemo, exportJSON, importJSON } from "../lib/storage";
import { download } from "../lib/utils";

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`relative h-6 w-11 rounded-full transition-colors focus-ring ${on ? "bg-accent" : "bg-surface2"}`} role="switch" aria-checked={on}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${on ? "translate-x-[22px]" : "translate-x-0.5"}`} />
    </button>
  );
}

export default function Settings() {
  const { theme, toggle, animations, setAnimations } = useTheme();
  const [msg, setMsg] = useState("");
  const [unit, setUnit] = useState(() => localStorage.getItem("ecopilot.unit") || "heures");
  const [detail, setDetail] = useState(() => localStorage.getItem("ecopilot.detail") || "standard");
  const fileRef = useRef<HTMLInputElement>(null);

  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(""), 2600); };
  const setUnitPref = (v: string) => { setUnit(v); localStorage.setItem("ecopilot.unit", v); flash("Préférence d'unité enregistrée."); };
  const setDetailPref = (v: string) => { setDetail(v); localStorage.setItem("ecopilot.detail", v); flash("Niveau de détail enregistré."); };

  function reset() {
    resetDemo();
    flash("Données de démonstration restaurées.");
    setTimeout(() => window.location.assign("/"), 700);
  }
  function onImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importJSON(String(reader.result));
      flash(res.ok ? `Import réussi : ${res.count} évaluations chargées.` : `Échec : ${res.error}`);
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Paramètres" subtitle="Préférences d'affichage et gestion du mode démonstration." />

      <div className="space-y-4">
        <Card className="flex items-center justify-between p-5">
          <div><h3 className="font-semibold text-ink">Thème de l'interface</h3><p className="text-sm text-muted">Sombre par défaut, basculable en un clic.</p></div>
          <Button variant="secondary" onClick={toggle}>{theme === "dark" ? <><Sun className="h-4 w-4" /> Clair</> : <><Moon className="h-4 w-4" /> Sombre</>}</Button>
        </Card>

        <Card className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent"><Zap className="h-5 w-5" /></span>
            <div><h3 className="font-semibold text-ink">Animations</h3><p className="text-sm text-muted">Transitions et effets de mouvement.</p></div>
          </div>
          <Toggle on={animations} onClick={() => setAnimations(!animations)} />
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center gap-2"><SlidersHorizontal className="h-5 w-5 text-accent" /><h3 className="font-semibold text-ink">Préférences d'affichage</h3></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block"><span className="mb-1.5 block text-sm text-muted">Unité de gain affichée</span>
              <Select value={unit} onChange={(e) => setUnitPref(e.target.value)}>
                <option value="heures">Heures / mois</option><option value="jours">Jours / mois</option>
              </Select>
            </label>
            <label className="block"><span className="mb-1.5 block text-sm text-muted">Niveau de détail des explications</span>
              <Select value={detail} onChange={(e) => setDetailPref(e.target.value)}>
                <option value="concis">Concis</option><option value="standard">Standard</option><option value="detaille">Détaillé</option>
              </Select>
            </label>
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-1 flex items-center gap-2"><Sparkles className="h-5 w-5 text-accent" /><h3 className="font-semibold text-ink">Mode démonstration</h3><Badge tone="accent">Actif</Badge></div>
          <p className="text-sm text-muted">Les évaluations sont générées localement à partir de scénarios et d'hypothèses pédagogiques, et sauvegardées dans le navigateur (LocalStorage). Aucune API externe, aucun compte, aucune donnée réelle.</p>
        </Card>

        <Card className="p-5">
          <h3 className="mb-3 font-semibold text-ink">Données</h3>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => download("ecopilot-export.json", exportJSON())}><Download className="h-4 w-4" /> Exporter (JSON)</Button>
            <Button variant="secondary" onClick={() => fileRef.current?.click()}><Upload className="h-4 w-4" /> Importer (JSON)</Button>
            <Button variant="danger" onClick={reset}><RotateCcw className="h-4 w-4" /> Restaurer les données de démonstration</Button>
            <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={onImport} />
          </div>
        </Card>

        <Card className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-accent to-emerald-400 text-sm font-bold text-[#042820]">NK</span>
            <div><h3 className="font-semibold text-ink">Nadia K.</h3><p className="text-sm text-muted">Lead Digital Strategy · compte fictif de démonstration</p></div>
          </div>
          <User className="h-5 w-5 text-muted" />
        </Card>

        {msg && <p className="text-center text-sm text-success">{msg}</p>}
      </div>
    </div>
  );
}
