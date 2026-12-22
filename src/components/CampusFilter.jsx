import { useApp } from "../context/AppContext.jsx";
import { campuses } from "../data/campusData.js";

export default function CampusFilter({ title, note = "Illustrative prototype data, not real Swiggy numbers." }) {
  const { adminCampus, setAdminCampus } = useApp();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h1 className="text-2xl font-extrabold">{title}</h1><p className="text-sm text-ink/60">{note}</p></div>
      <select className="input !w-auto" value={adminCampus} onChange={(e) => setAdminCampus(e.target.value)} aria-label="Campus">
        {Object.keys(campuses).map((c) => <option key={c}>{c}</option>)}
      </select>
    </div>
  );
}
