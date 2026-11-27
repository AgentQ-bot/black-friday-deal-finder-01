// Rendering: deal cards, the comparison strip and the detail panel.
import { CHECKED } from "./deals.js";
import { discountPct, saving, SIGNAL_LABEL, money } from "./verdict.js";

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top"><span class="store">${deal.store}</span><span class="cat">${deal.category}</span>
    <span class="signal s-${deal.signal}">${SIGNAL_LABEL[deal.signal]}</span></div>
    <h3>${deal.product}</h3>
    <p class="prices"><strong>${money(deal.price)}</strong> <s>${money(deal.was)}</s>
    <span class="off">-${pct}% · save ${money(saving(deal))}</span></p>
    <p class="evidence">${deal.evidence}</p>
    <p class="meta">Checked ${CHECKED} · Source: ${deal.source}</p>
    <div class="card-actions"><a class="buy" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store}</a>
    <button class="detail-btn" data-detail="${deal.id}">Why this verdict?</button></div>
  </article>`;
}

export function renderGrid(el, deals) {
  el.innerHTML = deals.length ? deals.map(dealCard).join("") :
    `<p class="empty">No checked deals match those filters. Clear a filter to see more.</p>`;
}

export function renderDetail(el, deal) {
  const pct = discountPct(deal);
  el.innerHTML = `<h2>${deal.product}</h2>
    <p class="prices"><strong>${money(deal.price)}</strong> <s>${money(deal.was)}</s> <span class="off">-${pct}%</span></p>
    <p><span class="signal s-${deal.signal}">${SIGNAL_LABEL[deal.signal]}</span></p>
    <p>${deal.evidence}</p>
    <dl><dt>Store</dt><dd>${deal.store}</dd><dt>Category</dt><dd>${deal.category}</dd>
    <dt>Price checked</dt><dd>${CHECKED}</dd><dt>Where the price was read</dt><dd>${deal.source}</dd></dl>
    <p><a class="buy" href="${deal.url}" target="_blank" rel="noopener">Open at ${deal.store}</a></p>
    <p class="meta">Prices move during Black Friday week. Confirm the price at the store before you buy.</p>`;
  el.hidden = false;
}

export function renderCompare(el, deals) {
  const byProduct = {};
  for (const d of deals) (byProduct[d.product] ||= []).push(d);
  const rows = Object.values(byProduct).filter(g => g.length > 1).map(g => {
    const sorted = [...g].sort((a, b) => a.price - b.price);
    const best = sorted[0];
    const others = sorted.slice(1).map(d => `${d.store} ${money(d.price)}`).join(" · ");
    return `<li><strong>${best.product}</strong>: best at ${best.store} ${money(best.price)} (also ${others})</li>`;
  });
  el.innerHTML = rows.length ? `<h2>Same product, compared</h2><ul>${rows.join("")}</ul>` : "";
}
