// HTML for each page, built from the deal data. Every value is escaped before it goes into the page.
// The list has a search box, category chips and a sort control; each row shows the verdict badge so a
// shopper can tell at a glance which cuts are real and which are only good.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString('en-US')}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
const verdictClass = (v) => (v === 'All-time low' ? 'verdict-low' : v === 'Strong' ? 'verdict-strong' : 'verdict-good');

export const categories = (deals) => [...new Set(deals.map((d) => d.category))].sort();

export function applyFilters(deals, query, category, sort) {
  const q = query.trim().toLowerCase();
  let shown = deals.filter(
    (d) =>
      (category === '' || d.category === category) &&
      (q === '' || `${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)),
  );
  const by = {
    off: (a, b) => percentOff(b) - percentOff(a),
    saved: (a, b) => saved(b) - saved(a),
    price: (a, b) => a.price - b.price,
  };
  return [...shown].sort(by[sort] ?? by.off);
}

export function rows(deals, query, category, sort) {
  const shown = applyFilters(deals, query, category, sort);
  if (shown.length === 0) return '<li class="empty">No deal matches. Try another word or category.</li>';
  return shown
    .map(
      (d) => `<li class="deal-row">
  <a class="deal-title" href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
  <span class="deal-store">${escape(d.store)}</span>
  <span class="deal-price">${usd(d.price)} <s>${usd(d.was)}</s></span>
  <span class="deal-off">${percentOff(d)}% off</span>
  <span class="verdict ${verdictClass(d.verdict)}">${escape(d.verdict)}</span>
</li>`,
    )
    .join('');
}

export function list(deals) {
  const cats = categories(deals);
  const chips = ['<button type="button" data-cat="" class="chip chip-on" aria-pressed="true">All</button>']
    .concat(cats.map((c) => `<button type="button" data-cat="${escape(c)}" class="chip" aria-pressed="false">${escape(c)}</button>`))
    .join('');
  return `<h1>Black Friday deals</h1>
<p class="lede">Twelve deals checked by hand on Black Friday, November 27, 2026. Every price was read from a live
deal roundup this morning; the verdict says honestly whether the cut is an all-time low, strong, or just good.</p>
<p class="controls"><label>Search <input type="search" id="q" aria-label="Search deals" placeholder="AirPods, TV, Dyson&hellip;"></label>
<label>Sort <select id="sort" aria-label="Sort deals">
<option value="off">Biggest % off</option>
<option value="saved">Most dollars saved</option>
<option value="price">Lowest price</option>
</select></label></p>
<p class="chips">${chips}</p>
<p class="count" id="count"></p>
<ul class="deals">${rows(deals, '', '', 'off')}</ul>
<p class="fine">Prices move all day on Black Friday. Check the price at the store before you buy.</p>`;
}

export function deal(d) {
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p><span class="verdict ${verdictClass(d.verdict)}">${escape(d.verdict)}</span></p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Price</dt><dd>${usd(d.price)}, usually ${usd(d.was)} (${percentOff(d)}% off, you save ${usd(saved(d))})</dd>
  <dt>Our read</dt><dd>${escape(d.note)}</dd>
  <dt>Checked</dt><dd>${day(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
</dl>
<p><a class="buy" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)}</a></p>
<p class="fine">Link goes to the store's search for this product. Confirm the price at checkout.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
