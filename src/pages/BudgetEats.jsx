import { useMemo, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import FoodCard from "../components/FoodCard.jsx";
import { cravings, foodItems } from "../data/foodItems.js";
import { matchBudget } from "../utils/budgetMatcher.js";
import { useApp } from "../context/AppContext.jsx";

export default function BudgetEats() {
  const { notify, addOrder } = useApp();
  const [budget, setBudget] = useState(100);
  const [craving, setCraving] = useState("filling");
  const [vegOnly, setVegOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("relevance");
  const [cart, setCart] = useState({});

  const results = useMemo(() => matchBudget({ budget, craving, vegOnly, query, sort }), [budget, craving, vegOnly, query, sort]);
  const lines = Object.entries(cart).map(([id, qty]) => ({ item: foodItems.find((f) => f.id === +id), qty }));
  const total = lines.reduce((s, l) => s + l.item.price * l.qty, 0);
  const left = budget - total;
  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const remove = (id) => setCart((c) => { const n = { ...c, [id]: (c[id] || 0) - 1 }; if (n[id] <= 0) delete n[id]; return n; });

  const place = () => {
    addOrder({ id: Date.now(), total, items: lines.length, simulated: true });
    setCart({});
    notify("Simulated order placed. No real payment or delivery.");
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold">Smart Budget Eats</h1>
        <p className="text-sm text-ink/60">Set a budget. We rank dishes by value for money using the local demo dataset.</p>
      </div>

      <div className="card space-y-4 p-4">
        <div>
          <div className="flex items-end justify-between"><label htmlFor="b" className="text-sm font-semibold">Budget</label><span className="text-2xl font-extrabold text-swiggy">₹{budget}</span></div>
          <input id="b" type="range" min={30} max={300} step={10} value={budget} onChange={(e) => setBudget(+e.target.value)} className="mt-2 w-full accent-[#FC8019]" />
        </div>
        <div className="flex flex-wrap gap-2">
          {cravings.map((c) => (
            <button key={c.key} onClick={() => setCraving(craving === c.key ? null : c.key)} className={`chip ${craving === c.key ? "chip-on" : ""}`}>{c.label}</button>
          ))}
          <button onClick={() => setVegOnly(!vegOnly)} className={`chip ${vegOnly ? "chip-on" : ""}`}>Veg only</button>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-3 text-ink/40" />
            <input className="input !pl-9" placeholder="Search dishes" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <select className="input !w-auto" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
            <option value="relevance">Best value</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
      </div>

      <p className="flex items-center gap-1.5 text-sm font-semibold"><Sparkles size={16} className="text-swiggy" /> {results.length} matches under ₹{budget}</p>
      <div className="space-y-3">
        {results.length === 0 && <div className="card p-6 text-center text-sm text-ink/60">Nothing fits. Raise your budget or clear a filter.</div>}
        {results.map((item) => (
          <FoodCard key={item.id} item={item} qty={cart[item.id] || 0} onAdd={() => add(item.id)} onRemove={() => remove(item.id)} showValue />
        ))}
      </div>

      {lines.length > 0 && (
        <div className="card sticky bottom-20 space-y-2 border-swiggy/40 p-4">
          <div className="flex justify-between text-sm"><span>Cart total</span><b>₹{total}</b></div>
          <div className="h-2 overflow-hidden rounded-full bg-mist"><div className={`h-full ${left < 0 ? "bg-red-500" : "bg-swiggy"}`} style={{ width: `${Math.min(100, (total / budget) * 100)}%` }} /></div>
          <p className={`text-xs font-semibold ${left < 0 ? "text-red-600" : "text-green-700"}`}>{left < 0 ? `₹${-left} over budget` : `₹${left} left in your budget`}</p>
          <button className="btn w-full" onClick={place} disabled={left < 0}>Place simulated order</button>
        </div>
      )}
    </div>
  );
}
