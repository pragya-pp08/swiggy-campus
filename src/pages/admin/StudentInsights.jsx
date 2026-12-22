import { useApp } from "../../context/AppContext.jsx";
import { campuses } from "../../data/campusData.js";
import CampusFilter from "../../components/CampusFilter.jsx";
import Bars from "../../components/Bars.jsx";

export default function StudentInsights() {
  const { adminCampus } = useApp();
  const d = campuses[adminCampus];
  return (
    <div className="space-y-6">
      <CampusFilter title="Student Insights" />
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-4"><h2 className="mb-3 font-bold">Budget distribution (% of students)</h2><Bars rows={d.budgets} /></div>
        <div className="card p-4"><h2 className="mb-3 font-bold">Most popular categories (%)</h2><Bars rows={d.cats} /></div>
        <div className="card p-4"><h2 className="mb-3 font-bold">Interest in campus features (%)</h2>
          <Bars color="bg-ink" max={100} rows={[["Late-night food", d.late], ["Group orders", d.group], ["Event ordering", d.events], ["Student Plus", d.plus]]} suffix="%" /></div>
        <div className="card p-4"><h2 className="mb-3 font-bold">Preferences</h2>
          <p className="text-sm">Average budget per meal: <b>₹{d.avgBudget}</b></p>
          <p className="mt-2 text-sm text-ink/70">Students cluster in the ₹60-100 band and favour filling, low-cost items. Demo insight, not a measured finding.</p></div>
      </div>
    </div>
  );
}
