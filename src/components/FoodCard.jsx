import { Plus, Minus } from "lucide-react";
import { getRestaurant } from "../data/foodItems.js";

const foodImages = {
  Meals: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=80",
  Pizza: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80",
  Snacks: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=80",
  Rolls: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&auto=format&fit=crop&q=80",
  Burgers: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80",
  "Late Night": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&auto=format&fit=crop&q=80",
  Desserts: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&auto=format&fit=crop&q=80",
  Beverages: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&auto=format&fit=crop&q=80",
};
export default function FoodCard({ item, qty = 0, onAdd, onRemove, showValue }) {
  const r = getRestaurant(item.restaurantId);
  return <div className="group flex items-center gap-3 rounded-2xl border border-black/[0.07] bg-white p-3 transition hover:shadow-md sm:gap-4 sm:p-4">
    <div className="h-[88px] w-[100px] shrink-0 overflow-hidden rounded-xl bg-mist sm:h-24 sm:w-28"><img src={foodImages[item.category] || foodImages.Meals} alt={item.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105"/></div>
    <div className="min-w-0 flex-1"><div className="flex items-center gap-1.5"><span className={`inline-flex h-4 w-4 items-center justify-center rounded-sm border ${item.veg ? "border-green-600" : "border-red-600"}`}><span className={`h-2 w-2 rounded-full ${item.veg ? "bg-green-600" : "bg-red-600"}`}/></span><p className="truncate text-sm font-bold">{item.name}</p></div><p className="mt-1 truncate text-xs text-ink/55">{r?.name} · {item.category}</p><p className="mt-1 text-sm font-extrabold">₹{item.price}{showValue && <span className="ml-2 text-xs font-medium text-green-700">Value score {item.value}</span>}</p></div>
    {qty === 0 ? <button className="rounded-lg border border-swiggy px-4 py-1.5 text-sm font-bold text-swiggy hover:bg-swiggy hover:text-white" onClick={onAdd} aria-label={`Add ${item.name}`}>ADD</button> : <div className="flex items-center gap-2 rounded-lg border border-swiggy px-2 py-1 text-swiggy"><button onClick={onRemove} aria-label="Remove one"><Minus size={15}/></button><span className="w-4 text-center text-sm font-bold">{qty}</span><button onClick={onAdd} aria-label="Add one"><Plus size={15}/></button></div>}
  </div>;
}
