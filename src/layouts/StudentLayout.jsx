import { NavLink, Outlet, Link, Navigate } from "react-router-dom";
import { Home, Wallet, Users, BadgePercent, User, LayoutDashboard, Moon, CalendarDays, Sparkles, Search, MapPin, ChevronDown } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

const tabs = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/budget", label: "Budget Eats", icon: Wallet },
  { to: "/night", label: "Night Owl", icon: Moon },
  { to: "/circles", label: "Campus Circles", icon: Users },
  { to: "/events", label: "Events", icon: CalendarDays },
  { to: "/plus", label: "Student Plus", icon: BadgePercent },
];
const navClass = ({ isActive }) => `relative flex items-center gap-2 whitespace-nowrap px-3 py-3 text-[13px] font-semibold transition ${isActive ? "text-swiggy after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[3px] after:rounded-full after:bg-swiggy" : "text-ink/65 hover:text-swiggy"}`;

export default function StudentLayout() {
  const { campus } = useApp();
  if (!campus) return <Navigate to="/" />;
  return (
    <div className="min-h-screen w-full bg-[#fff]">
      <div className="border-b border-black/[0.06] bg-white">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-7 lg:px-10">
          <Link to="/home" className="flex shrink-0 items-center gap-2" aria-label="Swiggy Campus home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-swiggy text-lg font-black text-white">S</span>
            <span className="text-[21px] font-black tracking-tight text-ink">swiggy<span className="text-swiggy"> campus</span></span>
          </Link>
          <div className="hidden items-center gap-2 rounded-xl bg-[#f5f5f5] px-3 py-2 text-xs font-semibold text-ink/70 md:flex"><MapPin size={15} className="text-swiggy" />{campus}<ChevronDown size={14} /></div>
          <Link to="/budget" className="hidden min-w-[190px] flex-1 items-center gap-2 rounded-xl bg-[#f5f5f5] px-3 py-2.5 text-xs text-ink/45 lg:flex"><Search size={15}/> Search for dishes or restaurants</Link>
          <div className="flex items-center gap-2">
            <Link to="/ai" className="hidden items-center gap-2 rounded-xl border border-black/10 px-3 py-2 text-xs font-semibold text-ink hover:border-swiggy hover:text-swiggy sm:flex"><Sparkles size={15} /> Campus assistant</Link>
            <Link to="/profile" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f5f5] text-ink hover:bg-orange-50 hover:text-swiggy" title="Profile"><User size={18} /></Link>
            <Link to="/admin" className="hidden items-center gap-2 rounded-xl bg-ink px-3 py-2 text-xs font-semibold text-white hover:bg-swiggy lg:flex"><LayoutDashboard size={15} /> Business view</Link>
          </div>
        </div>
      </div>
      <div className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-[1440px] items-center gap-1 overflow-x-auto px-3 sm:px-7 lg:px-10">
          {tabs.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end={to === "/home"} className={navClass}><Icon size={16} />{label}</NavLink>)}
        </nav>
      </div>
      <main className="mx-auto w-full max-w-[1440px] px-4 pb-10 pt-6 sm:px-7 sm:pt-8 lg:px-10"><Outlet /></main>
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex justify-around border-t border-black/10 bg-white/95 px-1 py-2 backdrop-blur md:hidden">
        {[...tabs.filter(({to}) => ["/home", "/budget", "/circles", "/plus"].includes(to)), {to:"/profile",label:"Profile",icon:User}].map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end={to === "/home"} className={({ isActive }) => `flex min-w-0 flex-col items-center gap-1 px-2 py-1 text-[10px] font-semibold ${isActive ? "text-swiggy" : "text-ink/50"}`}><Icon size={20} />{label === "Budget Eats" ? "Explore" : label === "Student Plus" ? "Plus" : label === "Campus Circles" ? "Circles" : label}</NavLink>)}
      </nav>
    </div>
  );
}
