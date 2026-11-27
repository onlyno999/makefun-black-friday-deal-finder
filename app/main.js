// Router and wiring for the finder. Two hash routes:
//
//   (empty)       the deal list: search, category chips, sort
//   #/deal/<id>   one deal's page
//
// The list re-renders only its rows when the shopper types, picks a chip or
// changes the sort, so the search box never loses focus. window.__shotReady
// is false while a page is being built and true once it is on screen, so a
// screenshot script knows when to capture.

import { deals } from './data.js';
import { dealPage, listPage, rowsHtml } from './views.js';

const root = document.getElementById('app');
const state = { q: '', cat: '', sort: 'off' };

function paintRows() {
  const list = root.querySelector('.deals');
  if (!list) return;
  list.innerHTML = rowsHtml(deals, state.q, state.cat, state.sort);
  const count = root.querySelector('#count');
  if (count) count.textContent = `${list.querySelectorAll('.deal-row').length} of ${deals.length} deals`;
}

function go() {
  window.__shotReady = false;
  const m = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (m) {
    const found = deals.find((d) => d.id === decodeURIComponent(m[1]));
    document.title = `${found ? found.title : 'Not found'} | Black Friday Deal Finder`;
    root.innerHTML = found ? dealPage(found) : '<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>';
  } else {
    document.title = 'Black Friday Deal Finder';
    root.innerHTML = listPage(deals);
    root.querySelector('#q').addEventListener('input', (e) => {
      state.q = e.target.value;
      paintRows();
    });
    root.querySelector('#sort').addEventListener('change', (e) => {
      state.sort = e.target.value;
      paintRows();
    });
    root.querySelector('.chips').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip || chip.classList.contains('chip-on')) return;
      root.querySelectorAll('.chip').forEach((c) => {
        c.classList.remove('chip-on');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('chip-on');
      chip.setAttribute('aria-pressed', 'true');
      state.cat = chip.dataset.cat;
      paintRows();
    });
    paintRows();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', go);
go();
