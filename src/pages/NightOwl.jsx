import { useState } from "react";
import { Link } from "react-router-dom";
import { Moon, Users, CalendarClock } from "lucide-react";
import FoodCard from "../components/FoodCard.jsx";
import { foodItems } from "../data/foodItems.js";
import { useApp } from "../context/AppContext.jsx";

const slots = [["10 PM - 12 AM", "Most outlets open"], ["12 AM - 2 AM", "Limited outlets"], ["2 AM - 4 AM", "Very limited"]];
const cats = ["All", "Late Night", "Snacks", "Desserts", "Beverages"];
const combos = [
  { key: "c1", name: "Exam Survival Combo", desc: "Maggi + Chai + Brownie", ids: [10, 11, 12], price: 140 },
  { key: "c2", name: "Study Group Snack Box", desc: "Fries + Garlic Bread + Cold Coffee", ids: [13, 6, 14], price: 190 },
];

export default function NightOwl() {
  const { scheduleOrder, scheduled, notify } = useApp();
  const [cat, setCat] = useState("All");
  const [slot, setSlot] = useState(null);
  const [cart, setCart] = useState({});
  const list = foodItems.filter((i) => (cat === "All" ? cats.slice(1).includes(i.category) : i.category === cat));
  const lines = Object.entries(cart);
  const total = lines.reduce((s, [, l]) => s + l.price * l.qty, 0);
  const add = (key, name, price) => setCart((c) => ({ ...c, [key]: { name, price, qty: (c[key]?.qty || 0) + 1 } }));
  const remove = (key) => setCart((c) => { const q = c[key].qty - 1; const n = { ...c }; if (q <= 0) delete n[key]; else n[key] = { ...c[key], qty: q }; return n; });
  const schedule = () => {
    if (!slot) return notify("Pick a time slot first");
    scheduleOrder({ slot, total, items: lines.length });
    setCart({}); setSlot(null);
    notify("Order scheduled (simulated)");
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-ink p-5 text-white">
        <Moon className="text-swiggy" />
        <h1 className="mt-2 text-2xl font-extrabold">Night Owl</h1>
        <p className="text-sm text-white/70">Late-night food and exam-season combos. Slot availability is simulated, not live restaurant status.</p>
      </div>

      <Link to="/circles" className="card flex items-center gap-3 p-3 text-sm font-semibold"><Users size={18} className="text-swiggy" /> Craving with friends? Start a Campus Circle</Link>

      <section>
        <h2 className="mb-2 font-bold">Exam-season combos</h2>
        <div className="grid grid-cols-2 gap-3">
          {combos.map((c) => (
            <div key={c.key} className="card p-3"><p className="text-sm font-bold">{c.name}</p><p className="text-xs text-ink/60">{c.desc}</p>
              <div className="mt-2 flex items-center justify-between"><b>₹{c.price}</b><button className="btn !px-3 !py-1.5" onClick={() => add(c.key, c.name, c.price)}>Add</button></div></div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-2 font-bold">Time slots (simulated)</h2>
        <div className="flex flex-wrap gap-2">
          {slots.map(([s, n]) => <button key={s} onClick={() => setSlot(s)} className={`chip ${slot === s ? "chip-on" : ""}`}>{s} · {n}</button>)}
        </div>
      </section>

      <div className="flex flex-wrap gap-2">{cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? "chip-on" : ""}`}>{c}</button>)}</div>
      <div className="space-y-3">
        {list.map((i) => <FoodCard key={i.id} item={i} qty={cart[i.id]?.qty || 0} onAdd={() => add(i.id, i.name, i.price)} onRemove={() => remove(i.id)} />)}
      </div>

      {lines.length > 0 && (
        <div className="card sticky bottom-20 space-y-2 border-swiggy/40 p-4">
          {lines.map(([k, l]) => <div key={k} className="flex justify-between text-sm"><span>{l.qty} × {l.name}</span><button className="text-xs text-red-600" onClick={() => remove(k)}>Remove one</button></div>)}
          <div className="flex justify-between border-t border-black/10 pt-2 text-sm font-bold"><span>Total</span><span>₹{total}</span></div>
          <button className="btn w-full" onClick={schedule}><CalendarClock size={16} /> Schedule order{slot ? ` for ${slot}` : ""}</button>
        </div>
      )}

      {scheduled.length > 0 && (
        <section><h2 className="mb-2 font-bold">Scheduled orders (simulated)</h2>
          {scheduled.map((s) => <div key={s.id} className="card mb-2 flex justify-between p-3 text-sm"><span>{s.slot}</span><b>₹{s.total}</b></div>)}</section>
      )}
    </div>
  );
}
