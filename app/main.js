// The app itself: reads the controls, filters and sorts the deals, and
// renders the grid or a deal's detail page on a hash route. No network
// requests: everything it shows comes from data.js in this folder.

import { deals } from "./data.js";
import { filterDeals, sortDeals, categoriesOf, storesOf, discountOf } from "./filters.js";
import { gridHtml, detailHtml, escapeHtml } from "./views.js";

const app = document.getElementById("app");
const countLine = document.getElementById("count");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");
const storeBox = document.getElementById("store");
const discountBox = document.getElementById("discount");
const verdictBox = document.getElementById("verdict");
const sortBox = document.getElementById("sort");

function fillOptions(box, values, allLabel) {
  box.innerHTML =
    `<option value="all">${escapeHtml(allLabel)}</option>` +
    values.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("");
}

fillOptions(categoryBox, categoriesOf(deals), "All categories");
fillOptions(storeBox, storesOf(deals), "All stores");

function readState() {
  return {
    query: searchBox.value,
    category: categoryBox.value,
    store: storeBox.value,
    minDiscount: discountBox.value,
    verdict: verdictBox.value,
    sort: sortBox.value,
  };
}

function renderGrid() {
  const state = readState();
  const shown = sortDeals(filterDeals(deals, state), state.sort);
  const best = shown.length > 0 ? Math.max(...shown.map(discountOf)) : 0;
  countLine.textContent = `Showing ${shown.length} of ${deals.length} deals${shown.length > 0 ? ` · biggest cut on screen: -${best}%` : ""}`;
  app.innerHTML = gridHtml(shown);
}

// A filtered view can be shared as a link: ?q=airpods&category=Audio&
// store=Amazon&minDiscount=50&verdict=true-low&sort=discount
function applyUrlParams() {
  const params = new URLSearchParams(location.search);
  const set = (box, value) => {
    if (value === null) return;
    if ([...box.options].some((o) => o.value === value)) box.value = value;
  };
  if (params.get("q") !== null) searchBox.value = params.get("q");
  set(categoryBox, params.get("category"));
  set(storeBox, params.get("store"));
  set(discountBox, params.get("minDiscount"));
  set(verdictBox, params.get("verdict"));
  set(sortBox, params.get("sort"));
}

applyUrlParams();

function render() {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/deal/")) {
    const id = decodeURIComponent(hash.slice(7));
    const deal = deals.find((d) => d.id === id);
    if (deal) {
      countLine.textContent = "Deal detail";
      app.innerHTML = detailHtml(deal);
      return;
    }
  }
  renderGrid();
}

for (const box of [searchBox, categoryBox, storeBox, discountBox, verdictBox, sortBox]) {
  box.addEventListener("input", renderGrid);
  box.addEventListener("change", renderGrid);
}

window.addEventListener("hashchange", render);
render();
