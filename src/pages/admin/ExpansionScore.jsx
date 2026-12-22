import { useState } from "react";

// Transparent weighted model: S = 0.30D + 0.20A + 0.20F + 0.15R + 0.15O
const factors = [
  { key: "D", label: "Student demand", w: 0.3 },
  { key: "A", label: "Affordability fit", w: 0.2 },
  { key: "F", label: "Ordering frequency potential", w: 0.2 },
  { key: "R", label: "Restaurant supply potential", w: 0.15 },
  { key: "O", label: "Operational feasibility", w: 0.15 },
];

export default function ExpansionScore() {
  const [v, setV] = useState({ D: 85, A: 72, F: 80, R: 60, O: 70 });
  const score = Math.round(factors.reduce((s, f) => s + f.w * v[f.key], 0));
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-extrabold">Campus Expansion Score</h1><p className="text-sm text-ink/60">Illustrative prototype model for a hypothetical campus. Not Swiggy's actual expansion algorithm; weights need research validation.</p></div>
      <div className="card flex items-center gap-6 p-6">
        <div className="flex h-28 w-28 items-center justify-center rounded-full border-8 border-swiggy text-3xl font-extrabold">{score}</div>
        <div><p className="text-lg font-bold">{score}/100</p><p className="text-sm text-ink/60">{score >= 75 ? "Strong candidate for a pilot launch" : score >= 55 ? "Promising, needs supply work" : "Not ready yet"}</p></div>
      </div>
      <div className="card space-y-4 p-6">
        {factors.map((f) => (
          <label key={f.key} className="block text-sm font-semibold">
            <span className="flex justify-between"><span>{f.label} <span className="font-normal text-ink/50">(weight {f.w})</span></span><span>{v[f.key]}</span></span>
            <input type="range" min={0} max={100} value={v[f.key]} onChange={(e) => setV({ ...v, [f.key]: +e.target.value })} className="mt-1 w-full accent-[#FC8019]" />
          </label>
        ))}
      </div>
    </div>
  );
}
