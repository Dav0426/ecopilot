import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, RadialBarChart, RadialBar,
  PieChart, Pie, Legend,
} from "recharts";

export const C = {
  accent: "#2ee0b0",
  amber: "#f5b13d",
  violet: "#a78bfa",
  success: "#34d399",
  danger: "#f87171",
  grid: "rgba(148,163,184,0.18)",
  axis: "#93a3b5",
};

const tip = {
  contentStyle: { background: "#10182a", border: "1px solid rgba(148,163,184,0.25)", borderRadius: 12, fontSize: 12, color: "#e7ecf6" },
  labelStyle: { color: "#e7ecf6", fontWeight: 600 },
  itemStyle: { color: "#cbd5e1" },
  cursor: { fill: "rgba(148,163,184,0.08)" },
};

export function HBars({ data, color = C.accent, suffix = "", max }: { data: { label?: string; name?: string; value: number }[]; color?: string; suffix?: string; max?: number }) {
  const rows = data.map((d) => ({ name: d.label ?? d.name ?? "", value: d.value }));
  return (
    <ResponsiveContainer width="100%" height={Math.max(150, rows.length * 44)}>
      <BarChart data={rows} layout="vertical" margin={{ left: 8, right: 28 }}>
        <XAxis type="number" hide domain={max ? [0, max] : undefined} />
        <YAxis type="category" dataKey="name" width={170} tick={{ fill: C.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip {...tip} formatter={(v: any) => [`${v}${suffix}`, ""]} />
        <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16} fill={color} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ColoredBars({ data }: { data: { name: string; value: number; color: string }[] }) {
  return (
    <ResponsiveContainer width="100%" height={Math.max(150, data.length * 44)}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 28 }}>
        <XAxis type="number" hide domain={[0, 100]} />
        <YAxis type="category" dataKey="name" width={150} tick={{ fill: C.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip {...tip} formatter={(v: any) => [`${v} / 100`, "Impact indicatif"]} />
        <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16}>
          {data.map((d, i) => <Cell key={i} fill={d.color} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function RadarBlock({ data, color = C.accent }: { data: { axis: string; value: number }[]; color?: string }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke={C.grid} />
        <PolarAngleAxis dataKey="axis" tick={{ fill: C.axis, fontSize: 11 }} />
        <Radar dataKey="value" stroke={color} fill={color} fillOpacity={0.32} />
        <Tooltip {...tip} formatter={(v: any) => [`${v} / 100`, ""]} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function Gauge({ value, label }: { value: number; label?: string }) {
  const data = [{ name: "v", value, fill: C.accent }];
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={170}>
        <RadialBarChart innerRadius="72%" outerRadius="100%" data={data} startAngle={210} endAngle={-30}>
          <defs>
            <linearGradient id="ecGauge" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C.amber} />
              <stop offset="100%" stopColor={C.accent} />
            </linearGradient>
          </defs>
          <RadialBar background={{ fill: "rgba(148,163,184,0.12)" }} dataKey="value" cornerRadius={20} fill="url(#ecGauge)" />
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end pb-3">
        <span className="text-4xl font-extrabold text-ink">{value}</span>
        <span className="text-xs text-muted">{label || "/ 100"}</span>
      </div>
    </div>
  );
}

export function Donut({ data, colors }: { data: { name: string; value: number }[]; colors: string[] }) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={88} paddingAngle={3} stroke="none">
          {data.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
        </Pie>
        <Legend wrapperStyle={{ fontSize: 11, color: C.axis }} />
        <Tooltip {...tip} formatter={(v: any, n: any) => [`${v}`, n]} />
      </PieChart>
    </ResponsiveContainer>
  );
}
