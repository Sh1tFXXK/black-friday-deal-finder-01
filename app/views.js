// Rendering for the deal board: deal cards, the detail page and the
// verdict badges. One job: turn deal objects into HTML. All text that
// comes from the data is escaped, so a deal title can never break the page.

import { discountOf, savingOf } from "./filters.js";

export const VERDICTS = {
  "true-low": { label: "True low", note: "All-time low price" },
  strong: { label: "Strong price", note: "Deep cut, worth buying" },
  routine: { label: "Routine sale", note: "Real discount, but small" },
  "check-first": { label: "Check first", note: "Cut is vs a list price rarely paid" },
};

export function money(amount) {
  return "$" + amount.toFixed(2).replace(/\.00$/, "");
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function checkedLabel(deal) {
  const when = deal.checked.replace("T", " ").replace("Z", " UTC");
  return `Checked ${when}`;
}

export function cardHtml(deal) {
  const pct = discountOf(deal);
  const verdict = VERDICTS[deal.verdict];
  return `
<article class="card" data-id="${escapeHtml(deal.id)}">
  <div class="card-top">
    <span class="chip store">${escapeHtml(deal.store)}</span>
    <span class="chip cat">${escapeHtml(deal.category)}</span>
    <span class="pct">-${pct}%</span>
  </div>
  <h3 class="card-title"><a href="#/deal/${escapeHtml(deal.id)}">${escapeHtml(deal.title)}</a></h3>
  <p class="prices"><span class="now">${money(deal.price)}</span>
    <span class="was">${money(deal.was)}</span>
    <span class="save">save ${money(savingOf(deal))}</span></p>
  <p class="verdict verdict-${escapeHtml(deal.verdict)}">${escapeHtml(verdict.label)}</p>
  <p class="why">${escapeHtml(deal.why)}</p>
  <p class="meta">${checkedLabel(deal)}<br>Source: ${escapeHtml(deal.source)}</p>
  <a class="buy" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
</article>`;
}

export function gridHtml(deals) {
  if (deals.length === 0) {
    return `<p class="empty">No deals match those filters. Loosen the search or pick another category.</p>`;
  }
  return `<div class="grid">${deals.map(cardHtml).join("")}</div>`;
}

export function detailHtml(deal) {
  const pct = discountOf(deal);
  const verdict = VERDICTS[deal.verdict];
  return `
<article class="detail">
  <p class="back"><a href="#/">&larr; All deals</a></p>
  <div class="card-top">
    <span class="chip store">${escapeHtml(deal.store)}</span>
    <span class="chip cat">${escapeHtml(deal.category)}</span>
    <span class="pct">-${pct}%</span>
  </div>
  <h2>${escapeHtml(deal.title)}</h2>
  <p class="prices big"><span class="now">${money(deal.price)}</span>
    <span class="was">${money(deal.was)}</span>
    <span class="save">save ${money(savingOf(deal))} (${pct}% off)</span></p>
  <p class="verdict verdict-${escapeHtml(deal.verdict)}">${escapeHtml(verdict.label)} &mdash; ${escapeHtml(verdict.note)}</p>
  <p class="why big">${escapeHtml(deal.why)}</p>
  <p class="meta">${checkedLabel(deal)}<br>Source: ${escapeHtml(deal.source)}</p>
  <a class="buy big" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
  <p class="note">Prices change fast on Black Friday weekend. The store page is the price that counts.</p>
</article>`;
}
