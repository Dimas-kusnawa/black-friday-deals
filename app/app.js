// App wiring for the deal finder: reads the shopper's search, category,
// store and discount filters, renders the deal cards, and keeps the URL in
// sync so a filtered view can be shared or screenshotted as-is.

import { CHECKED, DEALS, VERDICTS } from "./deals.js";
import { discountPct, distinctValues, filterDeals, savedAmount, sortDeals } from "./filters.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const searchBox = document.getElementById("search");
const categoryBar = document.getElementById("category-bar");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort");
const emptyBox = document.getElementById("empty");

// State starts from the URL (?q=, ?cat=, ?store=, ?min=, ?sort=) so a
// filtered view is a real, shareable state of the site, not a screenshot trick.
const params = new URLSearchParams(location.search);
const state = {
  query: params.get("q") || "",
  category: params.get("cat") || "All",
  store: params.get("store") || "All",
  minDiscount: params.get("min") || "",
  sort: params.get("sort") || "best",
};

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function dealCard(d) {
  const pct = discountPct(d);
  const v = VERDICTS[d.verdict];
  const el = document.createElement("article");
  el.className = "card";
  el.innerHTML =
    `<div class="card-top"><span class="cat">${d.category}</span>` +
    `<span class="pct">-${pct}%</span></div>` +
    `<h2>${d.product}</h2>` +
    `<p class="store">${d.store} &middot; ${d.ends}</p>` +
    `<p class="price"><span class="sale">${money(d.sale)}</span> ` +
    `<span class="usual">${money(d.usual)}</span> ` +
    `<span class="save">save ${money(savedAmount(d))}</span></p>` +
    `<p class="verdict ${v.cls}">${v.label}</p>` +
    `<p class="evidence">${d.evidence}</p>` +
    `<p class="meta">Checked ${CHECKED} &middot; Source: ${d.source}</p>` +
    `<a class="buy" href="${d.link}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>`;
  return el;
}

function render() {
  const shown = sortDeals(filterDeals(DEALS, state), state.sort);
  grid.replaceChildren(...shown.map(dealCard));
  countLine.textContent = `Showing ${shown.length} of ${DEALS.length} deals — checked ${CHECKED}`;
  emptyBox.hidden = shown.length !== 0;
  syncUrl();
}

function syncUrl() {
  const p = new URLSearchParams();
  if (state.query) p.set("q", state.query);
  if (state.category !== "All") p.set("cat", state.category);
  if (state.store !== "All") p.set("store", state.store);
  if (state.minDiscount) p.set("min", state.minDiscount);
  if (state.sort !== "best") p.set("sort", state.sort);
  const qs = p.toString();
  history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
}

function buildCategoryChips() {
  const cats = ["All", ...distinctValues(DEALS, "category")];
  for (const c of cats) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (c === state.category ? " active" : "");
    b.textContent = c === "All" ? "All categories" : c;
    b.setAttribute("aria-pressed", String(c === state.category));
    b.addEventListener("click", () => {
      state.category = c;
      categoryBar.querySelectorAll(".chip").forEach((x) => {
        const on = x.textContent === b.textContent;
        x.classList.toggle("active", on);
        x.setAttribute("aria-pressed", String(on));
      });
      render();
    });
    categoryBar.appendChild(b);
  }
}

function buildStoreOptions() {
  for (const s of distinctValues(DEALS, "store")) {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    storeSelect.appendChild(o);
  }
}

searchBox.value = state.query;
storeSelect.value = state.store;
discountSelect.value = state.minDiscount;
sortSelect.value = state.sort;

searchBox.addEventListener("input", () => {
  state.query = searchBox.value;
  render();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  render();
});
discountSelect.addEventListener("change", () => {
  state.minDiscount = discountSelect.value;
  render();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

buildCategoryChips();
buildStoreOptions();
render();
