import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { matchBudget } from "../utils/budgetMatcher.js";
import { getRestaurant } from "../data/foodItems.js";

const prompts = ["I have ₹120. Suggest something filling.", "Snacks for exam prep tonight", "Plan food for a club event for 80 people"];

function reply(text) {
  const t = text.toLowerCase();
  const amount = (text.match(/₹?\s?(\d{2,4})/) || [])[1];
  const people = (t.match(/(\d+)\s*(people|students|attendees|members)/) || [])[1];
  if (t.includes("event") && people) {
    const n = +people;
    const perHead = 70;
    return `Event plan for ${n} people (mock estimate):\n• ${Math.ceil(n * 1.2)} Paneer Kathi Rolls\n• ${Math.ceil(n * 0.5)} Garlic Bread portions\n• ${Math.ceil(n * 0.8)} Cold Coffees\nEstimated cost ≈ ₹${(n * perHead).toLocaleString("en-IN")} (about ₹${perHead}/head).`;
  }
  if (t.includes("exam") || t.includes("night") || t.includes("snack")) {
    const picks = matchBudget({ budget: 100, craving: "snack" }).slice(0, 3);
    return "Late-night study picks (simulated availability):\n" + picks.map((p) => `• ${p.name} – ₹${p.price}`).join("\n");
  }
  if (t.includes("friend") || t.includes("group")) {
    return "For a group, open Campus Circles: add everyone, pick dishes one by one, and the app splits the bill so shares add up exactly.";
  }
  if (amount) {
    const picks = matchBudget({ budget: +amount, craving: t.includes("fill") ? "filling" : null }).slice(0, 3);
    if (!picks.length) return `Nothing in the demo menu fits ₹${amount}. Try a higher budget.`;
    return `Best value under ₹${amount}:\n` + picks.map((p) => `• ${p.name} (${getRestaurant(p.restaurantId).name}) – ₹${p.price}`).join("\n");
  }
  return "I can match dishes to a budget, suggest night snacks, or size a club event. Try one of the prompts below.";
}

export default function AIPage() {
  const [msgs, setMsgs] = useState([{ from: "ai", text: "Hi! I'm Campus Food AI. Replies are simulated from a local demo dataset, not a live model." }]);
  const [input, setInput] = useState("");
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const send = (text) => {
    const q = (text ?? input).trim();
    if (!q) return;
    setMsgs((m) => [...m, { from: "me", text: q }, { from: "ai", text: reply(q) }]);
    setInput("");
  };

  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-xl font-extrabold">Campus Food AI</h1>
      <div className="space-y-2">
        {msgs.map((m, i) => (
          <div key={i} className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm ${m.from === "me" ? "ml-auto bg-swiggy text-white" : "bg-mist"}`}>{m.text}</div>
        ))}
        <div ref={end} />
      </div>
      <div className="flex flex-wrap gap-2">{prompts.map((p) => <button key={p} className="chip" onClick={() => send(p)}>{p}</button>)}</div>
      <div className="sticky bottom-20 flex gap-2 bg-white py-2">
        <input className="input" placeholder="Ask about budget, snacks, groups, events" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} />
        <button className="btn" onClick={() => send()} aria-label="Send"><Send size={16} /></button>
      </div>
    </div>
  );
}
