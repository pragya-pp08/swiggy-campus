import { ShieldCheck, Gift, Utensils, Cake } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

export const rewards = [
  { id: "r1", title: "Welcome bonus", desc: "Verified students get bonus points", pts: 50 },
  { id: "r2", title: "Free delivery coupon", desc: "Redeem on a simulated order", pts: -100 },
  { id: "r3", title: "₹50 off group order", desc: "Use in a Campus Circle", pts: -150 },
  { id: "r4", title: "Exam week bonus", desc: "Extra points during exams", pts: 80 },
];
const tiers = [
  { name: "Free", perks: ["Budget Eats", "Campus Circles", "Basic offers"] },
  { name: "Plus (concept)", perks: ["Free delivery on student orders", "Dineout student deals", "Birthday treat", "2x reward points"] },
];

export default function StudentPlus() {
  const { points, claimed, claimReward, verified, setVerified, history, notify, profile } = useApp();
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-gradient-to-br from-swiggy to-orange-600 p-5 text-white">
        <p className="text-xs font-semibold opacity-90">Student Plus · proposed concept, not an existing Swiggy membership</p>
        <p className="mt-3 text-lg font-bold">{profile.name}</p>
        <p className="text-sm opacity-90">VIT Bhopal · {verified ? "Verified student" : "Not verified"}</p>
        <p className="mt-4 text-3xl font-extrabold">{points} <span className="text-sm font-semibold">points</span></p>
      </div>

      <div className="card flex items-center gap-3 p-4">
        <ShieldCheck className={verified ? "text-green-600" : "text-ink/40"} />
        <div className="flex-1"><p className="text-sm font-bold">Student verification</p><p className="text-xs text-ink/60">{verified ? "Verified (simulated)" : "Simulated check, no real ID is collected"}</p></div>
        {!verified && <button className="btn" onClick={() => { setVerified(true); notify("Student status verified (simulated)"); }}>Verify</button>}
      </div>

      <section><h2 className="mb-2 font-bold">Rewards</h2>
        {rewards.map((r) => {
          const done = claimed.includes(r.id);
          return (
            <div key={r.id} className="card mb-2 flex items-center gap-3 p-3"><Gift className="text-swiggy" />
              <div className="flex-1"><p className="text-sm font-bold">{r.title}</p><p className="text-xs text-ink/60">{r.desc}</p></div>
              <button className="btn !px-3 !py-1.5" disabled={done} onClick={() => claimReward(r)}>{done ? "Claimed" : r.pts >= 0 ? `Claim +${r.pts}` : `Redeem ${-r.pts}`}</button></div>
          );
        })}</section>

      <section className="grid grid-cols-2 gap-3">
        <div className="card p-4"><Utensils className="text-swiggy" /><p className="mt-2 text-sm font-bold">Food offers</p><p className="text-xs text-ink/60">Student-only discounts (demo)</p></div>
        <div className="card p-4"><Utensils className="text-swiggy" /><p className="mt-2 text-sm font-bold">Dineout offers</p><p className="text-xs text-ink/60">Dining deals near campus (demo)</p></div>
        <div className="card col-span-2 flex items-center gap-3 p-4"><Cake className="text-swiggy" /><div><p className="text-sm font-bold">Birthday benefit</p><p className="text-xs text-ink/60">A treat on your birthday month (concept)</p></div></div>
      </section>

      <section><h2 className="mb-2 font-bold">Proposed tiers</h2>
        <div className="grid grid-cols-2 gap-3">{tiers.map((t) => <div key={t.name} className="card p-3"><p className="font-bold">{t.name}</p><ul className="mt-1 space-y-1 text-xs text-ink/70">{t.perks.map((p) => <li key={p}>• {p}</li>)}</ul></div>)}</div></section>

      <section><h2 className="mb-2 font-bold">Membership history</h2>
        {history.map((h) => <div key={h.id} className="mb-1 flex justify-between text-sm"><span>{h.text}</span><b className={h.pts >= 0 ? "text-green-700" : "text-red-600"}>{h.pts >= 0 ? "+" : ""}{h.pts}</b></div>)}</section>
    </div>
  );
}
