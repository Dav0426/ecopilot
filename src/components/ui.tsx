import { createContext, useContext } from "react";
import type {
  ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes,
  ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes,
} from "react";
import { cn } from "../lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg" | "icon";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-accent text-[#042820] hover:brightness-110 shadow-glow font-semibold",
  secondary: "bg-surface2 text-ink hover:bg-surface2/70 border border-line",
  ghost: "text-muted hover:text-ink hover:bg-surface2/60",
  outline: "border border-line text-ink hover:bg-surface2/60",
  danger: "bg-danger/15 text-danger border border-danger/40 hover:bg-danger/25",
};
const SIZES: Record<Size, string> = {
  sm: "h-9 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
  icon: "h-10 w-10",
};

export function Button({ variant = "secondary", size = "md", className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return <button className={cn("inline-flex items-center justify-center rounded-xl font-medium transition-all focus-ring disabled:opacity-50 disabled:pointer-events-none", VARIANTS[variant], SIZES[size], className)} {...props} />;
}

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("card", className)} {...props} />;
}

type Tone = "default" | "accent" | "amber" | "violet" | "success" | "warning" | "danger";
const TONES: Record<Tone, string> = {
  default: "border-line bg-surface2 text-muted",
  accent: "border-accent/40 bg-accent/15 text-accent",
  amber: "border-amber/40 bg-amber/15 text-amber",
  violet: "border-violet/40 bg-violet/15 text-violet",
  success: "border-success/40 bg-success/15 text-success",
  warning: "border-warning/40 bg-warning/15 text-warning",
  danger: "border-danger/40 bg-danger/15 text-danger",
};
export function Badge({ tone = "default", className, ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium", TONES[tone], className)} {...props} />;
}

export function Progress({ value, className, tone = "accent" }: { value: number; className?: string; tone?: "accent" | "success" | "amber" }) {
  const bar = tone === "success" ? "bg-success" : tone === "amber" ? "bg-amber" : "bg-accent";
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-surface2", className)}>
      <div className={cn("h-full rounded-full transition-all duration-700", bar)} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn("h-10 w-full rounded-xl border border-line bg-surface2/60 px-3 text-sm text-ink placeholder:text-muted/70 focus-ring", className)} {...props} />;
}
export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn("w-full rounded-xl border border-line bg-surface2/60 px-3 py-2.5 text-sm text-ink placeholder:text-muted/70 focus-ring", className)} {...props} />;
}
export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn("h-10 w-full rounded-xl border border-line bg-surface2/60 px-3 text-sm text-ink focus-ring", className)} {...props} />;
}
export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Slider({ label, value, min, max, step = 1, unit = "", onChange }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium text-ink">{label}</span>
        <span className="rounded-md bg-surface2 px-2 py-0.5 text-xs font-semibold text-accent">{value}{unit}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)}
        className="ec-range h-2 w-full cursor-pointer appearance-none rounded-full bg-surface2 focus-ring"
        style={{ background: `linear-gradient(to right, hsl(var(--accent)) 0%, hsl(var(--accent)) ${((value - min) / (max - min)) * 100}%, hsl(var(--surface2)) ${((value - min) / (max - min)) * 100}%, hsl(var(--surface2)) 100%)` }} />
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 max-w-2xl text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

const TabsCtx = createContext<{ value: string; set: (v: string) => void }>({ value: "", set: () => {} });
export function Tabs({ value, onValueChange, children }: { value: string; onValueChange: (v: string) => void; children: ReactNode }) {
  return <TabsCtx.Provider value={{ value, set: onValueChange }}>{children}</TabsCtx.Provider>;
}
export function TabsList({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-1 rounded-xl border border-line bg-surface/60 p-1">{children}</div>;
}
export function TabTrigger({ value, children }: { value: string; children: ReactNode }) {
  const { value: active, set } = useContext(TabsCtx);
  const on = active === value;
  return <button onClick={() => set(value)} className={cn("rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all focus-ring", on ? "bg-accent text-[#042820] shadow-glow" : "text-muted hover:text-ink hover:bg-surface2/60")}>{children}</button>;
}
export function TabPanel({ value, children }: { value: string; children: ReactNode }) {
  const { value: active } = useContext(TabsCtx);
  if (active !== value) return null;
  return <div className="animate-in">{children}</div>;
}

export function DemoNote({ className }: { className?: string }) {
  return <p className={cn("text-[11px] leading-relaxed text-muted/70", className)}>Mode démonstration : les résultats reposent sur des scénarios locaux et des hypothèses pédagogiques ajustables.</p>;
}
