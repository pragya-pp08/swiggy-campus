import { useApp } from "../../context/AppContext.jsx";
import { campuses } from "../../data/campusData.js";
import CampusFilter from "../../components/CampusFilter.jsx";
import Bars from "../../components/Bars.jsx";

export default function RestaurantInsights() {
  const { adminCampus } = useApp();
  const d = campuses[adminCampus];
  return (
    <div className="space-y-6">
      <CampusFilter title="Restaurant Opportunities" note="Recommendations from illustrative demand. Not actual onboarding or live supply data." />
      <div className="card p-4"><h2 className="mb-3 font-bold">Suggested partner types to onboard</h2>
        <div className="space-y-3">{d.partners.map((p) => (
          <div key={p.type} className="rounded-xl bg-mist p-3"><div className="flex justify-between text-sm font-semibold"><span>{p.type}</span><span>Demand {p.demand}/100</span></div>
            <p className="text-xs text-ink/60">High-demand window: {p.window}</p></div>))}</div></div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-4"><h2 className="mb-3 font-bold">Cuisine demand (%)</h2><Bars rows={d.cuisines} /></div>
        <div className="card p-4"><h2 className="mb-3 font-bold">Popular meal categories (%)</h2><Bars rows={d.cats} color="bg-ink" /></div>
      </div>
    </div>
  );
}
