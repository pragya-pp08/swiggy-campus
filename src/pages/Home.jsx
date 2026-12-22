import { Link } from "react-router-dom";
import { Wallet, Moon, Users, CalendarDays, Sparkles, BadgePercent, Star, ArrowRight, Clock3, ShieldCheck, ArrowUpRight } from "lucide-react";
import { restaurants } from "../data/foodItems.js";

const features = [
  { to: "/budget", label: "Smart Budget Eats", sub: "Find meals that fit your budget", icon: Wallet },
  { to: "/night", label: "Night Owl", sub: "Late-night food for long study hours", icon: Moon },
  { to: "/circles", label: "Campus Circles", sub: "Order together and split the bill", icon: Users },
  { to: "/events", label: "Campus Events", sub: "Plan food for your next campus event", icon: CalendarDays },
];
const restaurantPhotos = [
  "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&auto=format&fit=crop&q=85",
];
const categories = [
  {name:"North Indian", image:"https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&auto=format&fit=crop&q=80"},
  {name:"Pizza", image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&auto=format&fit=crop&q=80"},
  {name:"Burgers", image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop&q=80"},
  {name:"Rolls", image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&auto=format&fit=crop&q=80"},
  {name:"Desserts", image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&auto=format&fit=crop&q=80"},
  {name:"Beverages", image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&auto=format&fit=crop&q=80"},
];

export default function Home() {
  return (
    <div className="space-y-9 lg:space-y-12">
      <section className="relative overflow-hidden rounded-[26px] bg-[#171a29] text-white">
        <div className="absolute inset-0 opacity-35" style={{backgroundImage:"linear-gradient(90deg,#171a29 0%,rgba(23,26,41,.95) 42%,rgba(23,26,41,.2) 100%),url(https://images.unsplash.com/photo-1547592180-85f173990554?w=1600&auto=format&fit=crop&q=80)",backgroundSize:"cover",backgroundPosition:"center"}} />
        <div className="relative grid min-h-[300px] items-center gap-8 px-6 py-10 sm:px-10 lg:min-h-[370px] lg:grid-cols-[1.1fr_.9fr] lg:px-14">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-white/90">VIT BHOPAL CAMPUS PILOT</p>
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[58px]">Good food.<br/>Great campus days.</h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-white/75 sm:text-base">Your campus food companion for pocket-friendly meals, late-night cravings and group orders.</p>
            <div className="mt-7 flex flex-wrap gap-3"><Link to="/budget" className="inline-flex items-center gap-2 rounded-xl bg-swiggy px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#e96e12]">Explore food <ArrowRight size={17}/></Link><Link to="/circles" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20">Order with friends</Link></div>
          </div>
          <div className="hidden grid-cols-2 gap-3 lg:grid">
            <img className="mt-10 h-44 w-full rounded-2xl object-cover shadow-2xl" src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=85" alt="Indian thali"/><img className="h-52 w-full rounded-2xl object-cover shadow-2xl" src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=85" alt="Fresh pizza"/>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-swiggy">Explore by category</p><h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-[28px]">What's on your mind?</h2></div><Link to="/budget" className="text-sm font-bold text-swiggy hover:underline">View all <ArrowUpRight className="inline" size={15}/></Link></div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-5">{categories.map((c)=><Link to="/budget" key={c.name} className="group text-center"><div className="mx-auto aspect-square max-w-[150px] overflow-hidden rounded-full bg-[#f5f5f5] transition group-hover:-translate-y-1 group-hover:shadow-lg"><img src={c.image} alt={c.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105"/></div><p className="mt-2 text-xs font-bold text-ink sm:text-sm">{c.name}</p></Link>)}</div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-swiggy">Made for campus life</p><h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-[28px]">Your campus, your way</h2></div><span className="hidden text-xs text-ink/45 sm:block">Student-first experiences</span></div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">{features.map(({to,label,sub,icon:Icon})=><Link key={to} to={to} className="group flex items-center gap-4 rounded-2xl border border-black/[0.07] bg-white p-4 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg sm:p-5"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-swiggy"><Icon size={23}/></span><div className="min-w-0 flex-1"><p className="font-extrabold">{label}</p><p className="mt-1 text-xs leading-5 text-ink/55">{sub}</p></div><ArrowRight size={17} className="shrink-0 text-ink/30 transition group-hover:translate-x-1 group-hover:text-swiggy"/></Link>)}</div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-swiggy">Popular around campus</p><h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-[28px]">Restaurants to explore</h2></div><span className="text-xs text-ink/45">Illustrative demo listings</span></div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">{restaurants.map((r,i)=><article key={r.id} className="group overflow-hidden rounded-2xl border border-black/[0.06] bg-white transition hover:-translate-y-1 hover:shadow-xl"><div className="relative h-48 overflow-hidden bg-[#f4f4f4]"><img src={restaurantPhotos[i%restaurantPhotos.length]} alt={r.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/><span className="absolute bottom-3 left-3 rounded-md bg-white/95 px-2 py-1 text-[11px] font-bold text-ink">CAMPUS PICK</span></div><div className="p-4"><div className="flex items-start justify-between gap-2"><h3 className="font-extrabold">{r.name}</h3><span className="flex shrink-0 items-center gap-1 rounded-md bg-[#267e3e] px-1.5 py-0.5 text-xs font-bold text-white">{r.rating}<Star size={10} fill="white"/></span></div><p className="mt-1 text-xs text-ink/55">{r.cuisine} · ₹{r.priceForTwo} for two</p><div className="mt-3 flex items-center gap-1.5 border-t border-black/[0.06] pt-3 text-xs text-ink/60"><Clock3 size={14}/>{r.deliveryTime}<span className="ml-auto text-[10px] font-semibold text-amber-700">Demo availability</span></div></div></article>)}</div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]"><Link to="/plus" className="flex items-center gap-4 rounded-2xl border border-orange-200 bg-[#fff8f1] p-5 transition hover:border-swiggy"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-swiggy"><BadgePercent size={25}/></span><div className="flex-1"><p className="font-extrabold">Student Plus</p><p className="mt-1 text-xs text-ink/60">A proposed membership with student-only rewards and offers.</p></div><ArrowRight className="text-swiggy"/></Link><div className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white p-5"><ShieldCheck className="shrink-0 text-green-700" size={25}/><div><p className="text-sm font-bold">Designed around student needs</p><p className="mt-1 text-xs text-ink/55">Budget-first · Community-led · Campus-focused</p></div></div></section>
      <p className="text-center text-[11px] text-ink/40">Competition prototype inspired by Swiggy. Restaurant listings, ordering, availability and delivery are simulated; this is not an official Swiggy product.</p>
    </div>
  );
}
