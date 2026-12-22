import { useState } from "react";
import { Plus, X, CalendarDays } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { eventTypes, pastEventOrders } from "../data/events.js";
import { planEvent } from "../utils/eventPlanner.js";

const blank = { name: "", type: "Hackathon", date: "", attendees: "", budget: "", hours: 3, veg: true };

export default function CampusEvents() {
  const { events, addEvent, notify } = useApp();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState(blank);
  const [errors, setErrors] = useState({});
  const [plan, setPlan] = useState(null);
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));

  const validate = () => {
    const e = {};
    if (!f.name.trim()) e.name = "Enter an event name";
    if (!f.date) e.date = "Pick a date";
    if (!(+f.attendees >= 5)) e.attendees = "At least 5 attendees";
    if (!(+f.budget > 0)) e.budget = "Enter a budget";
    else if (+f.attendees >= 5 && +f.budget < +f.attendees * 20) e.budget = `Budget too low (min ₹${f.attendees * 20})`;
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const generate = () => { if (validate()) setPlan(planEvent({ attendees: +f.attendees, budget: +f.budget, hours: +f.hours, vegOnly: f.veg })); };
  const save = () => {
    addEvent({ name: f.name.trim(), organizer: "You", type: f.type, date: f.date, attendees: +f.attendees, budget: +f.budget });
    notify("Event added to the list");
    setOpen(false); setF(blank); setPlan(null); setErrors({});
  };
  const Err = ({ k }) => errors[k] ? <span className="text-xs font-normal text-red-600">{errors[k]}</span> : null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-extrabold">Campus Events</h1><p className="text-sm text-ink/60">Plan bulk food for your club. Quantities and prices are mock estimates.</p></div>
        <button className="btn" onClick={() => setOpen(!open)}>{open ? <X size={16} /> : <Plus size={16} />}{open ? "Close" : "Create"}</button>
      </div>

      {open && (
        <div className="card space-y-3 p-4">
          <label className="block text-sm font-semibold">Event name<input className="input mt-1" value={f.name} onChange={(e) => set("name", e.target.value)} /><Err k="name" /></label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm font-semibold">Type<select className="input mt-1" value={f.type} onChange={(e) => set("type", e.target.value)}>{eventTypes.map((t) => <option key={t}>{t}</option>)}</select></label>
            <label className="block text-sm font-semibold">Date<input type="date" className="input mt-1" value={f.date} onChange={(e) => set("date", e.target.value)} /><Err k="date" /></label>
            <label className="block text-sm font-semibold">Attendees<input type="number" className="input mt-1" value={f.attendees} onChange={(e) => set("attendees", e.target.value)} /><Err k="attendees" /></label>
            <label className="block text-sm font-semibold">Food budget (₹)<input type="number" className="input mt-1" value={f.budget} onChange={(e) => set("budget", e.target.value)} /><Err k="budget" /></label>
            <label className="block text-sm font-semibold">Duration (hours)<input type="number" min={1} className="input mt-1" value={f.hours} onChange={(e) => set("hours", e.target.value)} /></label>
            <label className="flex items-end gap-2 pb-2 text-sm font-semibold"><input type="checkbox" checked={f.veg} onChange={(e) => set("veg", e.target.checked)} className="accent-[#FC8019]" /> Veg only</label>
          </div>
          <button className="btn w-full" onClick={generate}>Generate food plan</button>
        </div>
      )}

      {plan && open && (
        <div className="card space-y-2 border-swiggy/40 p-4">
          <h2 className="font-bold">{plan.tier} plan{plan.bulkDiscount ? ` · ${plan.bulkDiscount}% bulk discount (mock)` : ""}</h2>
          {plan.lines.map((l) => <div key={l.name} className="flex justify-between text-sm"><span>{l.qty} × {l.name} @ ₹{l.unit}</span><b>₹{l.cost}</b></div>)}
          <div className="flex justify-between border-t border-black/10 pt-2 text-sm font-bold"><span>Estimated cost</span><span>₹{plan.total}</span></div>
          <p className={`text-sm font-semibold ${plan.overBudget ? "text-red-600" : "text-green-700"}`}>{plan.overBudget ? `₹${-plan.remaining} over budget even on the leanest menu` : `₹${plan.remaining} remaining`}</p>
          <button className="btn w-full" onClick={save}>Save event</button>
        </div>
      )}

      <section><h2 className="mb-2 font-bold">Upcoming events</h2>
        {events.map((e) => (
          <div key={e.id} className="card mb-2 flex items-center gap-3 p-3"><CalendarDays className="text-swiggy" />
            <div className="flex-1"><p className="text-sm font-bold">{e.name}</p><p className="text-xs text-ink/60">{e.type} · {e.date} · {e.attendees} people · by {e.organizer}</p></div><b className="text-sm">₹{e.budget.toLocaleString("en-IN")}</b></div>
        ))}</section>

      <section><h2 className="mb-2 font-bold">Previous event orders</h2>
        {pastEventOrders.map((e) => <div key={e.id} className="card mb-2 flex justify-between p-3 text-sm"><span>{e.name} · {e.attendees} people · {e.date}</span><b>₹{e.cost.toLocaleString("en-IN")}</b></div>)}</section>
    </div>
  );
}
