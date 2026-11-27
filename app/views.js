// Page HTML, built from the deal data. Everything that came from the data
// is escaped before it lands in the page. The list page carries a search
// box, category chips and a sort control; every row wears its verdict badge,
// so a shopper sees at a glance which cuts are real and which are only good.

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
function money(n) {
  return `$${n.toLocaleString('en-US')}`;
}
function pctOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}
function dollarsSaved(d) {
  return d.was - d.price;
}
function checkedAt(iso) {
  return new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
}
function badgeFor(v) {
  if (v === 'All-time low') return 'verdict-low';
  if (v === 'Strong') return 'verdict-strong';
  return 'verdict-good';
}

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function filterDeals(deals, query, category, sort) {
  const q = query.trim().toLowerCase();
  const shown = deals.filter((d) => {
    if (category !== '' && d.category !== category) return false;
    if (q === '') return true;
    return `${d.title} ${d.store} ${d.category} ${d.verdict} ${d.note}`.toLowerCase().includes(q);
  });
  const order = {
    off: (a, b) => pctOff(b) - pctOff(a),
    saved: (a, b) => dollarsSaved(b) - dollarsSaved(a),
    price: (a, b) => a.price - b.price,
  };
  return [...shown].sort(order[sort] ?? order.off);
}

function rowHtml(d) {
  return (
    '<li class="deal-row">' +
    `<a class="deal-title" href="#/deal/${encodeURIComponent(d.id)}">${esc(d.title)}</a>` +
    `<span class="deal-store">${esc(d.store)}</span>` +
    `<span class="deal-price">${money(d.price)} <s>${money(d.was)}</s></span>` +
    `<span class="deal-off">${pctOff(d)}% off</span>` +
    `<span class="verdict ${badgeFor(d.verdict)}">${esc(d.verdict)}</span>` +
    '</li>'
  );
}

export function rowsHtml(deals, query, category, sort) {
  const shown = filterDeals(deals, query, category, sort);
  if (shown.length === 0) return '<li class="empty">No deal matches. Try another word or category.</li>';
  let out = '';
  for (const d of shown) out += rowHtml(d);
  return out;
}

export function listPage(deals) {
  let chips = '<button type="button" data-cat="" class="chip chip-on" aria-pressed="true">All</button>';
  for (const c of categoriesOf(deals)) {
    chips += `<button type="button" data-cat="${esc(c)}" class="chip" aria-pressed="false">${esc(c)}</button>`;
  }
  return (
    '<h1>Black Friday deals</h1>' +
    '<p class="lede">Twelve deals checked by hand on Black Friday, November 27, 2026. Every price was read from a live ' +
    'deal roundup this morning; the verdict says honestly whether the cut is an all-time low, strong, or just good.</p>' +
    '<p class="controls"><label>Search <input type="search" id="q" aria-label="Search deals" placeholder="AirPods, TV, Dyson&hellip;"></label>' +
    '<label>Sort <select id="sort" aria-label="Sort deals">' +
    '<option value="off">Biggest % off</option>' +
    '<option value="saved">Most dollars saved</option>' +
    '<option value="price">Lowest price</option>' +
    '</select></label></p>' +
    `<p class="chips">${chips}</p>` +
    '<p class="count" id="count"></p>' +
    `<ul class="deals">${rowsHtml(deals, '', '', 'off')}</ul>` +
    '<p class="fine">Prices move all day on Black Friday. Check the price at the store before you buy.</p>'
  );
}

export function dealPage(d) {
  return (
    '<p><a href="#/">&larr; All deals</a></p>' +
    `<h1>${esc(d.title)}</h1>` +
    `<p><span class="verdict ${badgeFor(d.verdict)}">${esc(d.verdict)}</span></p>` +
    '<dl>' +
    `<dt>Store</dt><dd>${esc(d.store)}</dd>` +
    `<dt>Category</dt><dd>${esc(d.category)}</dd>` +
    `<dt>Price</dt><dd>${money(d.price)}, usually ${money(d.was)} (${pctOff(d)}% off, you save ${money(dollarsSaved(d))})</dd>` +
    `<dt>Our read</dt><dd>${esc(d.note)}</dd>` +
    `<dt>Checked</dt><dd>${checkedAt(d.checked)}</dd>` +
    `<dt>Read in</dt><dd>${esc(d.source)}</dd>` +
    '</dl>' +
    `<p><a class="buy" href="${esc(d.url)}" rel="noopener">Find it at ${esc(d.store)}</a></p>` +
    '<p class="fine">Link goes to the store\'s search for this product. Confirm the price at checkout.</p>'
  );
}
