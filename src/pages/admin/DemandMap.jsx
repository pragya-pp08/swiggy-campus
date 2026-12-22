import { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { campuses } from "../../data/campusData.js";
import CampusFilter from "../../components/CampusFilter.jsx";
import Bars from "../../components/Bars.jsx";

// Mock zone map: a simple grid, shaded by density. No real geodata.
export default function DemandMap() {
  const { adminCampus } = useApp();
  const d = campuses[adminCampus];
  const [sel, setSel] = useState(0);
  const z = d.zones[Math.min(sel, d.zones.length - 1)];
  return (
    <div className="space-y-6">
      <CampusFilter title="Campus Demand Map" note="Mock campus zones with illustrative demand. Not real geodata." />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card p-4 lg:col-span-2">
          <div className="grid grid-cols-3 gap-2">
            {d.zones.map((zone, i) => (
              <button key={zone.name} onClick={() => setSel(i)} aria-pressed={sel === i}
                className={`flex h-24 flex-col items-center justify-center rounded-xl border-2 text-center text-xs font-semibold ${sel === i ? "border-ink" : "border-transparent"}`}
                style={{ background: `rgba(252,128,25,${0.12 + zone.density / 120})`, color: zone.density > 60 ? "#fff" : "#282C3F" }}>
                {zone.name}<span className="text-lg font-extrabold">{zone.density}</span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-ink/60">Darker = higher student density and demand index. Tap a zone for details.</p>
        </div>
        <div className="card space-y-2 p-4"><h2 className="font-bold">{z.name}</h2>
          <p className="text-sm">Students registered: <b>{z.students}</b></p><p className="text-sm">Top demand: <b>{z.top}</b></p><p className="text-sm">Peak time: <b>{z.peak}</b></p><p className="text-sm">Demand index: <b>{z.density}/100</b></p></div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-4"><h2 className="mb-3 font-bold">Preferred cuisines (%)</h2><Bars rows={d.cuisines} /></div>
        <div className="card p-4"><h2 className="mb-3 font-bold">Estimated demand by time</h2><Bars rows={d.hours} color="bg-ink" /></div>
      </div>
      <div className="card p-4"><h2 className="mb-2 font-bold">Potential expansion opportunities</h2>
        <ul className="space-y-1 text-sm">{[...d.zones].sort((a, b) => b.density - a.density).slice(0, 3).map((x) => <li key={x.name}>• <b>{x.name}</b>: start with {x.top.toLowerCase()} around {x.peak}</li>)}</ul></div>
    </div>
  );
}
