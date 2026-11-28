// Filtering and sorting for the deal board. One job: given the full deal
// list and the controls' state, return the deals to show, in order.

export function discountOf(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savingOf(deal) {
  return Math.max(0, deal.was - deal.price);
}

// The verdicts, best first, for sorting by "best deal first".
const VERDICT_RANK = { "true-low": 0, strong: 1, routine: 2, "check-first": 3 };

export function verdictRank(deal) {
  return VERDICT_RANK[deal.verdict] ?? 9;
}

export function filterDeals(deals, state) {
  const query = (state.query || "").trim().toLowerCase();
  const minDiscount = Number(state.minDiscount || 0);
  return deals.filter((deal) => {
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (state.store !== "all" && deal.store !== state.store) return false;
    if (discountOf(deal) < minDiscount) return false;
    if (state.verdict !== "all" && deal.verdict !== state.verdict) return false;
    if (query) {
      const hay = `${deal.title} ${deal.store} ${deal.category}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "discount") {
    list.sort((a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a));
  } else if (sort === "saving") {
    list.sort((a, b) => savingOf(b) - savingOf(a));
  } else if (sort === "price-low") {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === "price-high") {
    list.sort((a, b) => b.price - a.price);
  } else {
    // "best": verdict first, then discount, then dollars saved.
    list.sort(
      (a, b) =>
        verdictRank(a) - verdictRank(b) ||
        discountOf(b) - discountOf(a) ||
        savingOf(b) - savingOf(a),
    );
  }
  return list;
}

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}
