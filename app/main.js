// Entry point: wire search, filters and sorting to the deal grid.
import { DEALS } from "./deals.js";
import { discountPct } from "./verdict.js";
import { renderGrid, renderDetail, renderCompare } from "./render.js";

const state = { q: "", category: "All", store: "All", minOff: 0, signal: "All", sort: "discount" };

const grid = document.getElementById("grid");
const count = document.getElementById("count");
const detail = document.getElementById("detail");

function fillSelect(id, values) {
  const el = document.getElementById(id);
  el.innerHTML = values.map(v => `<option>${v}</option>`).join("");
}

function visibleDeals() {
  const q = state.q.toLowerCase();
  const list = DEALS.filter(d =>
    (!q || (d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)) &&
    (state.category === "All" || d.category === state.category) &&
    (state.store === "All" || d.store === state.store) &&
    (state.signal === "All" || d.signal === state.signal) &&
    discountPct(d) >= state.minOff);
  if (state.sort === "discount") list.sort((a, b) => discountPct(b) - discountPct(a));
  if (state.sort === "price") list.sort((a, b) => a.price - b.price);
  if (state.sort === "saving") list.sort((a, b) => (b.was - b.price) - (a.was - a.price));
  return list;
}

function refresh() {
  const list = visibleDeals();
  renderGrid(grid, list);
  count.textContent = list.length + " of " + DEALS.length + " checked deals";
  renderCompare(document.getElementById("compare"), DEALS);
}

fillSelect("category", ["All", ...new Set(DEALS.map(d => d.category))]);
fillSelect("store", ["All", ...new Set(DEALS.map(d => d.store))]);

document.getElementById("search").addEventListener("input", e => { state.q = e.target.value; refresh(); });
document.getElementById("category").addEventListener("change", e => { state.category = e.target.value; refresh(); });
document.getElementById("store").addEventListener("change", e => { state.store = e.target.value; refresh(); });
document.getElementById("signal").addEventListener("change", e => { state.signal = e.target.value; refresh(); });
document.getElementById("sort").addEventListener("change", e => { state.sort = e.target.value; refresh(); });
document.getElementById("minoff").addEventListener("input", e => {
  state.minOff = Number(e.target.value);
  document.getElementById("minoff-label").textContent = state.minOff + "%+ off";
  refresh();
});
document.getElementById("reset").addEventListener("click", () => location.reload());
grid.addEventListener("click", e => {
  const btn = e.target.closest("[data-detail]");
  if (!btn) return;
  const deal = DEALS.find(d => d.id === btn.dataset.detail);
  if (deal) { renderDetail(detail, deal); detail.scrollIntoView({ behavior: "smooth" }); }
});

refresh();
