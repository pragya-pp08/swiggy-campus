import { Users, TrendingUp, Moon, CalendarDays, Wallet, Clock, UsersRound } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from "recharts";
import { useApp } from "../../context/AppContext.jsx";
import { campuses } from "../../data/campusData.js";
import CampusFilter from "../../components/CampusFilter.jsx";
import Bars from "../../components/Bars.jsx";

export const Stat = ({ icon: Icon, label, value }) => (
  <div className="card p-4"><Icon size={18} className="text-swiggy" /><p className="mt-2 text-2xl font-extrabold">{value}</p><p className="text-xs text-ink/60">{label}</p></div>
);

export default function Dashboard() {
  const { registrations, adminCampus } = useApp();
  const d = campuses[adminCampus];
  const regs = adminCampus === "VIT Bhopal" ? registrations : d.regs;
  return (
    <div className="space-y-6">
      <CampusFilter title="Overview" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={Users} label="Registrations (live in demo)" value={regs.toLocaleString("en-IN")} />
        <Stat icon={TrendingUp} label="Campus demand score" value={`${d.demand}/100`} />
        <Stat icon={Wallet} label="Avg student budget" value={`₹${d.avgBudget}`} />
        <Stat icon={Clock} label="Peak ordering hour" value="12 AM" />
        <Stat icon={Moon} label="Late-night demand" value={`${d.late}%`} />
        <Stat icon={CalendarDays} label="Event-ordering interest" value={`${d.events}%`} />
        <Stat icon={UsersRound} label="Group-order interest" value={`${d.group}%`} />
        <Stat icon={TrendingUp} label="Membership interest" value={`${d.plus}%`} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-4"><h2 className="mb-3 font-bold">Budget distribution (% of students)</h2>
          <ResponsiveContainer width="100%" height={240}><BarChart data={d.budgets.map(([k, v]) => ({ k, v }))}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="k" /><YAxis /><Tooltip /><Bar dataKey="v" fill="#FC8019" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
        <div className="card p-4"><h2 className="mb-3 font-bold">Orders by hour (index)</h2>
          <ResponsiveContainer width="100%" height={240}><LineChart data={d.hours.map(([k, v]) => ({ k, v }))}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="k" /><YAxis /><Tooltip /><Line dataKey="v" stroke="#282C3F" strokeWidth={3} dot /></LineChart></ResponsiveContainer></div>
      </div>
      <div className="card p-4"><h2 className="mb-3 font-bold">Popular food categories (%)</h2><Bars rows={d.cats} /></div>
    </div>
  );
}
