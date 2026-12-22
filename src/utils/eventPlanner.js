// Mock planner: picks the richest menu tier that fits the budget, with a bulk discount.
const tiers = [
  { name: "Lean", items: [["Veg Burger", 60, 1], ["Cutting Chai", 40, 1]] },
  { name: "Standard", items: [["Paneer Kathi Roll", 80, 1], ["French Fries", 55, 0.5], ["Cold Coffee", 70, 0.8]] },
  { name: "Premium", items: [["Margherita Pizza (S)", 149, 0.5], ["Garlic Bread", 79, 0.5], ["Cold Coffee", 70, 1], ["Chocolate Brownie", 65, 1]] },
];

export function planEvent({ attendees, budget, hours = 2, vegOnly = true }) {
  const bulk = attendees >= 75 ? 0.85 : attendees >= 30 ? 0.9 : 1;
  const longEvent = hours > 3 ? 1.3 : 1;
  const build = (t) => {
    const lines = t.items.map(([name, price, per]) => {
      const qty = Math.ceil(attendees * per * longEvent);
      return { name, qty, unit: Math.round(price * bulk), cost: Math.round(price * bulk) * qty };
    });
    if (!vegOnly) {
      const qty = Math.ceil(attendees * 0.3);
      lines.push({ name: "Egg Roll (non-veg add-on)", qty, unit: Math.round(70 * bulk), cost: Math.round(70 * bulk) * qty });
    }
    return { tier: t.name, lines, total: lines.reduce((s, l) => s + l.cost, 0) };
  };
  const plans = tiers.map(build);
  const fitting = plans.filter((p) => p.total <= budget);
  const chosen = fitting.length ? fitting[fitting.length - 1] : plans[0];
  return { ...chosen, remaining: budget - chosen.total, overBudget: chosen.total > budget, bulkDiscount: Math.round((1 - bulk) * 100) };
}
