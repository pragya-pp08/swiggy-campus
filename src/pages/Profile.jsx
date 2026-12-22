import { Heart, RotateCcw, Store } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { restaurants } from "../data/foodItems.js";

export default function Profile() {
  const { profile, patchProfile, toggleSaved, campus, verified, orders, resetDemo, notify } = useApp();
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold">Profile</h1>
      <div className="card space-y-3 p-4">
        <label className="block text-sm font-semibold">Name<input className="input mt-1" value={profile.name} onChange={(e) => patchProfile({ name: e.target.value })} /></label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-semibold">Hostel / block<select className="input mt-1" value={profile.hostel} onChange={(e) => patchProfile({ hostel: e.target.value })}>{["Block A", "Block B", "Block C", "Girls Hostel"].map((h) => <option key={h}>{h}</option>)}</select></label>
          <label className="block text-sm font-semibold">Daily budget (₹)<input type="number" min={0} className="input mt-1" value={profile.dailyBudget} onChange={(e) => patchProfile({ dailyBudget: Math.max(0, +e.target.value || 0) })} /></label>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" className="accent-[#FC8019]" checked={profile.veg} onChange={(e) => patchProfile({ veg: e.target.checked })} /> I prefer veg food</label>
        <p className="text-xs text-ink/60">{campus} · Student Plus: {verified ? "verified (simulated)" : "not verified"}</p>
      </div>

      <section><h2 className="mb-2 font-bold">Saved restaurants</h2>
        {restaurants.map((r) => {
          const on = profile.saved.includes(r.id);
          return <div key={r.id} className="card mb-2 flex items-center gap-3 p-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-swiggy"><Store size={19}/></span><span className="flex-1 text-sm font-semibold">{r.name}</span>
            <button aria-label={on ? "Unsave" : "Save"} onClick={() => toggleSaved(r.id)}><Heart size={20} className={on ? "fill-swiggy text-swiggy" : "text-ink/30"} /></button></div>;
        })}</section>

      <section><h2 className="mb-2 font-bold">Past simulated orders</h2>
        {orders.length === 0 && <p className="card p-4 text-sm text-ink/60">No orders yet. Place one from Budget Eats or a Campus Circle.</p>}
        {orders.map((o) => <div key={o.id} className="card mb-2 flex justify-between p-3 text-sm"><span>Simulated order · {o.items} {o.items === 1 ? "item" : "items"}</span><b>₹{o.total}</b></div>)}</section>

      <section className="space-y-2"><h2 className="font-bold">Help and settings</h2>
        <button className="btn-ghost w-full" onClick={() => notify("This is a competition prototype. No real orders or payments.")}>About this prototype</button>
        <button className="btn-ghost w-full" onClick={resetDemo}><RotateCcw size={16} /> Reset demo data</button></section>
    </div>
  );
}
