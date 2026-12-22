import { CalendarDays } from "lucide-react";
import { useApp } from "../../context/AppContext.jsx";
import { Stat } from "./Dashboard.jsx";
import CampusFilter from "../../components/CampusFilter.jsx";
import { Users, Wallet } from "lucide-react";

export default function EventAnalytics() {
  const { events } = useApp();
  const people = events.reduce((s, e) => s + e.attendees, 0);
  const demand = events.reduce((s, e) => s + e.budget, 0);
  return (
    <div className="space-y-6">
      <CampusFilter title="Event Demand" note="Includes events created in the student app. Figures are demo estimates." />
      <div className="grid grid-cols-3 gap-3">
        <Stat icon={CalendarDays} label="Upcoming events" value={events.length} />
        <Stat icon={Users} label="Estimated attendees" value={people.toLocaleString("en-IN")} />
        <Stat icon={Wallet} label="Estimated food demand" value={`₹${demand.toLocaleString("en-IN")}`} />
      </div>
      <div className="card p-4"><h2 className="mb-3 font-bold">Event pipeline</h2>
        <div className="overflow-x-auto"><table className="w-full text-left text-sm">
          <thead className="text-xs text-ink/60"><tr><th className="py-1">Event</th><th>Date</th><th>Attendees</th><th className="text-right">Food budget</th></tr></thead>
          <tbody>{events.map((e) => <tr key={e.id} className="border-t border-black/5"><td className="py-2 font-semibold">{e.name}</td><td>{e.date}</td><td>{e.attendees}</td><td className="text-right">₹{e.budget.toLocaleString("en-IN")}</td></tr>)}</tbody></table></div></div>
      <div className="card p-4"><h2 className="mb-2 font-bold">Restaurant opportunity</h2>
        <p className="text-sm text-ink/70">Bulk-friendly formats (rolls, snack boxes, beverages) fit event orders best. Partners supplying 100+ portions per slot could capture this demand. Demo recommendation.</p></div>
    </div>
  );
}
