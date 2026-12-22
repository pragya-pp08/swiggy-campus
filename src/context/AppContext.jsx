import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { seedEvents } from "../data/events.js";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

function usePersisted(key, initial) {
  const [v, setV] = useState(() => {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage unavailable */ } }, [key, v]);
  return [v, setV];
}

export function AppProvider({ children }) {
  const [campus, setCampus] = usePersisted("sc_campus", "VIT Bhopal");
  const [registrations, setRegistrations] = usePersisted("sc_regs", 1284);
  const [interestedCampuses, setInterested] = usePersisted("sc_interest", []);
  const [orders, setOrders] = usePersisted("sc_orders", []);
  const [events, setEvents] = usePersisted("sc_events", seedEvents);
  const [scheduled, setScheduled] = usePersisted("sc_sched", []);
  const [points, setPoints] = usePersisted("sc_points", 120);
  const [claimed, setClaimed] = usePersisted("sc_claimed", []);
  const [history, setHistory] = usePersisted("sc_hist", [{ id: 0, text: "Joined Student Plus (demo)", pts: 120 }]);
  const [verified, setVerified] = usePersisted("sc_verified", false);
  const [profile, setProfile] = usePersisted("sc_profile", { name: "Student", hostel: "Block A", dailyBudget: 200, veg: false, saved: [] });
  const [adminCampus, setAdminCampus] = useState("VIT Bhopal");
  const [toast, setToast] = useState(null);

  const notify = useCallback((msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); }, []);

  const registerInterest = (name) => {
    if (interestedCampuses.includes(name)) return notify("You already registered for " + name);
    setInterested([...interestedCampuses, name]);
    setRegistrations(registrations + 1);
    notify("Interest registered for " + name);
  };
  const addOrder = (o) => setOrders((p) => [o, ...p]);
  const addEvent = (e) => setEvents((p) => [{ ...e, id: Date.now() }, ...p]);
  const scheduleOrder = (o) => setScheduled((p) => [{ ...o, id: Date.now() }, ...p]);
  const claimReward = (r) => {
    if (claimed.includes(r.id)) return notify("Already claimed");
    if (!verified) return notify("Verify your student status first");
    if (points + r.pts < 0) return notify("Not enough points");
    setPoints(points + r.pts); setClaimed([...claimed, r.id]);
    setHistory((h) => [{ id: Date.now(), text: r.title, pts: r.pts }, ...h]);
    notify(r.pts >= 0 ? `+${r.pts} points added (demo)` : `Redeemed for ${-r.pts} points (demo)`);
  };
  const patchProfile = (p) => setProfile((x) => ({ ...x, ...p }));
  const toggleSaved = (id) => setProfile((x) => ({ ...x, saved: x.saved.includes(id) ? x.saved.filter((s) => s !== id) : [...x.saved, id] }));
  const resetDemo = () => { try { localStorage.clear(); } catch { /* ignore */ } location.href = "/"; };

  return (
    <Ctx.Provider value={{ campus, setCampus, registrations, registerInterest, interestedCampuses, orders, addOrder, events, addEvent, scheduled, scheduleOrder, points, claimed, history, claimReward, verified, setVerified, profile, patchProfile, toggleSaved, adminCampus, setAdminCampus, resetDemo, notify }}>
      {children}
      {toast && <div role="status" className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white shadow-lg md:bottom-8">{toast}</div>}
    </Ctx.Provider>
  );
}
