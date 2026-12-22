import { useMemo, useState } from "react";
import { UserPlus, X, CheckCircle2, Circle } from "lucide-react";
import { restaurants, foodItems } from "../data/foodItems.js";
import { splitBill } from "../utils/splitCalculator.js";
import FoodCard from "../components/FoodCard.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function CampusCircles() {
  const { notify, addOrder } = useApp();
  const [name, setName] = useState("");
  const [created, setCreated] = useState(false);
  const [friend, setFriend] = useState("");
  const [members, setMembers] = useState([{ name: "You", items: {} }]);
  const [active, setActive] = useState(0);
  const [rid, setRid] = useState(1);
  const [method, setMethod] = useState("item");
  const [discount, setDiscount] = useState(30);
  const [paid, setPaid] = useState({});
  const [confirmed, setConfirmed] = useState(false);

  const menu = foodItems.filter((f) => f.restaurantId === rid);
  const split = useMemo(() => splitBill({
    members: members.map((m) => ({ name: m.name, items: Object.entries(m.items).map(([id, qty]) => ({ price: foodItems.find((f) => f.id === +id).price, qty })) })),
    deliveryFee: 30, taxRate: 0.05, discount, method,
  }), [members, discount, method]);

  const addFriend = () => {
    const n = friend.trim();
    if (!n) return notify("Enter a friend's name");
    if (members.some((m) => m.name.toLowerCase() === n.toLowerCase())) return notify("Already in the circle");
    setMembers([...members, { name: n, items: {} }]);
    setFriend("");
  };
  const removeMember = (i) => { if (i === 0) return; setMembers(members.filter((_, k) => k !== i)); setActive(0); };
  const change = (id, d) => setMembers(members.map((m, i) => {
    if (i !== active) return m;
    const q = (m.items[id] || 0) + d;
    const items = { ...m.items };
    if (q <= 0) delete items[id]; else items[id] = q;
    return { ...m, items };
  }));
  const switchRestaurant = (id) => { setRid(id); setMembers(members.map((m) => ({ ...m, items: {} }))); setPaid({}); };

  if (!created) {
    return (
      <div className="space-y-4">
        <h1 className="text-xl font-extrabold">Campus Circles</h1>
        <div className="card space-y-3 p-4">
          <label className="block text-sm font-semibold">Circle name
            <input className="input mt-1" placeholder="e.g. Block C midnight gang" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <button className="btn w-full" onClick={() => name.trim() ? setCreated(true) : notify("Give your circle a name")}>Create circle</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div><h1 className="text-xl font-extrabold">{name}</h1><p className="text-sm text-ink/60">Group order · simulated, no real payment</p></div>

      <div className="card space-y-3 p-4">
        <div className="flex gap-2">
          <input className="input" placeholder="Add a friend" value={friend} onChange={(e) => setFriend(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addFriend()} />
          <button className="btn" onClick={addFriend} aria-label="Add friend"><UserPlus size={16} /></button>
        </div>
        <div className="flex flex-wrap gap-2">
          {members.map((m, i) => (
            <span key={m.name} className={`chip flex items-center gap-1 ${i === active ? "chip-on" : ""}`}>
              <button onClick={() => setActive(i)}>{m.name}</button>
              {i > 0 && <button onClick={() => removeMember(i)} aria-label={`Remove ${m.name}`}><X size={12} /></button>}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto">
        {restaurants.map((r) => (
          <button key={r.id} onClick={() => switchRestaurant(r.id)} className={`chip shrink-0 ${rid === r.id ? "chip-on" : ""}`}>{r.name}</button>
        ))}
      </div>

      <p className="text-sm font-semibold">Picking for: <span className="text-swiggy">{members[active].name}</span></p>
      <div className="space-y-2">
        {menu.map((f) => <FoodCard key={f.id} item={f} qty={members[active].items[f.id] || 0} onAdd={() => change(f.id, 1)} onRemove={() => change(f.id, -1)} />)}
      </div>

      <div className="card space-y-3 p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">Split the bill</h2>
          <div className="flex gap-1">
            {[["item", "By items"], ["equal", "Equally"]].map(([k, l]) => (
              <button key={k} onClick={() => setMethod(k)} className={`chip ${method === k ? "chip-on" : ""}`}>{l}</button>
            ))}
          </div>
        </div>
        <label className="flex items-center justify-between text-sm">Group discount (₹)
          <input type="number" min={0} className="input !w-24 text-right" value={discount} onChange={(e) => setDiscount(Math.max(0, +e.target.value || 0))} />
        </label>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-ink/60"><tr><th className="py-1">Member</th><th>Food</th><th>Tax</th><th>Delivery</th><th>Disc.</th><th className="text-right">Pays</th><th /></tr></thead>
            <tbody>
              {split.rows.map((r, i) => (
                <tr key={r.name} className="border-t border-black/5">
                  <td className="py-2 font-semibold">{r.name}</td><td>₹{r.subtotal}</td><td>₹{r.tax}</td><td>₹{r.delivery}</td><td>−₹{r.discount}</td>
                  <td className="text-right font-bold">₹{r.share}</td>
                  <td className="pl-2">{confirmed && (
                    <button onClick={() => setPaid({ ...paid, [r.name]: !paid[r.name] })} aria-label="Toggle paid">
                      {paid[r.name] ? <CheckCircle2 size={18} className="text-green-600" /> : <Circle size={18} className="text-ink/30" />}
                    </button>)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between border-t border-black/10 pt-2 text-sm font-bold">
          <span>Group total {split.matches ? "Shares match" : "Mismatch"}</span><span>₹{split.grandTotal}</span>
        </div>
        {!confirmed ? (
          <button className="btn w-full" disabled={split.foodTotal === 0} onClick={() => { setConfirmed(true); addOrder({ id: Date.now(), total: split.grandTotal, items: members.length, simulated: true }); notify("Group order confirmed (simulated)"); }}>Confirm group order</button>
        ) : (
          <p className="rounded-xl bg-green-50 p-3 text-sm text-green-800">Order confirmed in simulated mode. Tap the circles to mark who has paid.</p>
        )}
      </div>
    </div>
  );
}
