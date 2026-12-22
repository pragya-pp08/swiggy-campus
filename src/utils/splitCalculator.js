// Distribute an integer `total` across `weights`; shares always sum exactly to total
// (largest-remainder method).
export function distribute(total, weights) {
  const sum = weights.reduce((a, b) => a + b, 0);
  const w = sum === 0 ? weights.map(() => 1) : weights;
  const s = sum === 0 ? w.length : sum;
  const raw = w.map((x) => (total * x) / s);
  const out = raw.map(Math.floor);
  let rem = total - out.reduce((a, b) => a + b, 0);
  raw
    .map((r, i) => ({ i, f: r - Math.floor(r) }))
    .sort((a, b) => b.f - a.f)
    .forEach(({ i }) => { if (rem > 0) { out[i] += 1; rem -= 1; } });
  return out;
}

/**
 * members: [{ name, items: [{ price, qty }] }]
 * Item-based: own items + tax (proportional) + delivery (equal) - discount (proportional).
 * Equal: grand total divided equally.
 */
export function splitBill({ members, deliveryFee = 0, taxRate = 0.05, discount = 0, method = "item" }) {
  const subtotals = members.map((m) => m.items.reduce((s, i) => s + i.price * i.qty, 0));
  const foodTotal = subtotals.reduce((a, b) => a + b, 0);
  const tax = Math.round(foodTotal * taxRate);
  const disc = Math.min(discount, foodTotal);
  const grandTotal = foodTotal + tax + deliveryFee - disc;
  const n = members.length || 1;

  let shares, taxShare, deliveryShare, discountShare;
  if (method === "equal") {
    shares = distribute(grandTotal, members.map(() => 1));
    taxShare = distribute(tax, members.map(() => 1));
    deliveryShare = distribute(deliveryFee, members.map(() => 1));
    discountShare = distribute(disc, members.map(() => 1));
  } else {
    taxShare = distribute(tax, subtotals);
    deliveryShare = distribute(deliveryFee, members.map(() => 1));
    discountShare = distribute(disc, subtotals);
    shares = subtotals.map((s, i) => s + taxShare[i] + deliveryShare[i] - discountShare[i]);
  }
  return {
    foodTotal, tax, deliveryFee, discount: disc, grandTotal, memberCount: n,
    rows: members.map((m, i) => ({
      name: m.name, subtotal: subtotals[i], tax: taxShare[i], delivery: deliveryShare[i], discount: discountShare[i], share: shares[i],
    })),
    matches: shares.reduce((a, b) => a + b, 0) === grandTotal,
  };
}
