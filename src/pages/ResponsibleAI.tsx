import { ShieldCheck, Scale, Eye, UserCheck, Lock, Activity, XCircle } from "lucide-react";
import { Card, PageHeader } from "../components/ui";

const PRINCIPLES = [
  { icon: Scale, title: "Proportionnalité", text: "Choisir la technologie la plus simple capable de répondre au besoin." },
  { icon: Eye, title: "Transparence", text: "Expliquer les hypothèses, les critères et les limites de la recommandation." },
  { icon: UserCheck, title: "Validation humaine", text: "Maintenir une intervention humaine lorsque les décisions sont sensibles ou lorsque les conséquences sont importantes." },
  { icon: Lock, title: "Protection des données", text: "Limiter les données collectées et éviter tout usage de données réelles dans le mode démonstration." },
  { icon: Activity, title: "Mesure continue", text: "Comparer les résultats réels avec les estimations afin d'améliorer la décision." },
];

const LIMITS = [
  "ne remplace pas une étude complète ;",
  "ne calcule pas de véritables émissions carbone ;",
  "ne recommande pas automatiquement une solution sans validation humaine ;",
  "ne traite pas de données d'entreprise réelles ;",
  "ne prend pas de décision à la place des équipes.",
];

export default function ResponsibleAI() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Une IA utile doit rester proportionnée, transparente et contrôlable" subtitle="Les principes qui guident chaque recommandation d'EcoPilot." />

      <div className="grid gap-4 sm:grid-cols-2">
        {PRINCIPLES.map((p) => (
          <Card key={p.title} className="p-5">
            <div className="mb-2 flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent"><p.icon className="h-5 w-5" /></span>
              <h3 className="font-bold text-ink">{p.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted">{p.text}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-5 p-6">
        <div className="mb-3 flex items-center gap-2 text-ink"><ShieldCheck className="h-5 w-5 text-success" /><h3 className="font-bold">Ce qu'EcoPilot ne fait pas</h3></div>
        <ul className="space-y-2">
          {LIMITS.map((l) => <li key={l} className="flex items-start gap-2 text-sm text-muted"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />{l}</li>)}
        </ul>
      </Card>
    </div>
  );
}
