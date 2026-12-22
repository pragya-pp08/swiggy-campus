import { foodItems } from "../data/foodItems.js";

// value = how much "fullness + popularity" you get per rupee
export const valueScore = (i) => Math.round(((i.fill * 20 + i.popularity) / i.price) * 10) / 10;

export function matchBudget({ budget, craving = null, vegOnly = false, query = "", sort = "relevance" }) {
  let list = foodItems.filter((i) => i.price <= budget);
  if (craving) list = list.filter((i) => i.tags.includes(craving));
  if (vegOnly) list = list.filter((i) => i.veg);
  if (query.trim()) list = list.filter((i) => i.name.toLowerCase().includes(query.trim().toLowerCase()));
  const withValue = list.map((i) => ({ ...i, value: valueScore(i) }));
  if (sort === "price-asc") return withValue.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return withValue.sort((a, b) => b.price - a.price);
  return withValue.sort((a, b) => b.value - a.value);
}
