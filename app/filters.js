// Filter and sort logic for the deal finder (pure functions, no DOM here).
// Kept separate from app.js so the rules can be read and tested on their own.

import { VERDICTS } from "./deals.js";

/** Discount percent of a deal, computed from its two prices. */
export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

/** Money saved on a deal. */
export function savedAmount(deal) {
  return Math.max(0, deal.usual - deal.sale);
}

/**
 * Apply the shopper's filters to a deal list.
 * state: { query, category, store, minDiscount }
 * Query matches product, store or category, case-insensitive.
 */
export function filterDeals(deals, state) {
  const q = (state.query || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (state.category && state.category !== "All" && d.category !== state.category) return false;
    if (state.store && state.store !== "All" && d.store !== state.store) return false;
    if (state.minDiscount && discountPct(d) < Number(state.minDiscount)) return false;
    if (q) {
      const hay = `${d.product} ${d.store} ${d.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

/**
 * Sort a deal list. Modes:
 * - best: verdict rank first (NEW LOW, then STRONG, then ROUTINE), then
 *   biggest discount — the best deals are the first thing a shopper sees.
 * - discount: biggest % off first.
 * - price-low: lowest sale price first.
 * - price-high: highest sale price first.
 * - savings: most dollars saved first.
 */
export function sortDeals(deals, mode) {
  const list = [...deals];
  switch (mode) {
    case "discount":
      return list.sort((a, b) => discountPct(b) - discountPct(a));
    case "price-low":
      return list.sort((a, b) => a.sale - b.sale);
    case "price-high":
      return list.sort((a, b) => b.sale - a.sale);
    case "savings":
      return list.sort((a, b) => savedAmount(b) - savedAmount(a));
    case "best":
    default:
      return list.sort(
        (a, b) =>
          VERDICTS[a.verdict].rank - VERDICTS[b.verdict].rank ||
          discountPct(b) - discountPct(a)
      );
  }
}

/** Distinct values of a field, in first-seen order, for building filters. */
export function distinctValues(deals, field) {
  const seen = new Set();
  const out = [];
  for (const d of deals) {
    if (!seen.has(d[field])) {
      seen.add(d[field]);
      out.push(d[field]);
    }
  }
  return out;
}
