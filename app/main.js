// A deal finder: every deal and a page for each, on hash routes. The deals are in data.js, so the site needs no
// network to show them; each deal links out to its store.
//
//   #/            the list, with search, category chips and sort
//   #/deal/<id>   one deal
//
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot script knows when
// to capture.

import { deals } from './data.js';
import { deal, list, missing, rows } from './views.js';

const app = document.getElementById('app');
let query = '';
let category = '';
let sort = 'off';

function refreshRows() {
  const shown = app.querySelector('.deals');
  if (!shown) return;
  shown.innerHTML = rows(deals, query, category, sort);
  const count = app.querySelector('#count');
  if (count) {
    const n = shown.querySelectorAll('.deal-row').length;
    count.textContent = `${n} of ${deals.length} deals`;
  }
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Black Friday Deal Finder`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'Black Friday Deal Finder';
    app.innerHTML = list(deals);
    const search = app.querySelector('#q');
    const sortSel = app.querySelector('#sort');
    search.addEventListener('input', () => {
      query = search.value;
      refreshRows();
    });
    sortSel.addEventListener('change', () => {
      sort = sortSel.value;
      refreshRows();
    });
    app.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        app.querySelectorAll('.chip').forEach((c) => {
          c.classList.remove('chip-on');
          c.setAttribute('aria-pressed', 'false');
        });
        chip.classList.add('chip-on');
        chip.setAttribute('aria-pressed', 'true');
        category = chip.dataset.cat;
        refreshRows();
      });
    });
    refreshRows();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
