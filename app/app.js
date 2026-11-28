import { deals } from './deals.js';

const root = document.querySelector('#app');
const state = { search: '', category: 'All', store: 'All', discount: 0, sort: 'percent' };
const categories = ['TV', 'Audio', 'Laptops', 'Home', 'Kitchen', 'Gaming', 'Toys', 'Phones', 'Smart Home', 'Streaming'];
const money = value => '$' + value.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 });
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const tier = deal => ({ 'ALL-TIME LOW': 'gold', 'STRONG DEAL': 'green', 'SOLID DEAL': 'blue', 'MODEST CUT': 'grey' }[deal.verdict]);

function illustration(deal) {
  let shape;
  switch (deal.category) {
    case 'TV': shape = '<rect x="24" y="30" width="192" height="112" rx="7"/><path d="M98 143l-10 15m54-15 10 15M79 159h82"/><path class="screen" d="M33 39h174v94H33z"/><path class="wave" d="M35 130L111 41h45L77 130zm66 0 79-89h25v40l-44 49z"/>'; break;
    case 'Laptops': shape = '<path d="M51 43h138v96H51z"/><path class="screen" d="M60 52h120v77H60z"/><path d="M51 139l-25 17h188l-25-17M95 151h50"/><path class="wave" d="M61 127l63-74h43l-63 74z"/>'; break;
    case 'Audio': shape = deal.id.includes('airpods') ? '<rect x="65" y="94" width="110" height="65" rx="25"/><path d="M67 111h106M114 133h12"/><path d="M74 35c-22 0-22 35 0 35h9v25h13V49c0-8-10-14-22-14zm92 0c22 0 22 35 0 35h-9v25h-13V49c0-8 10-14 22-14z"/>' : '<path d="M64 111V84a56 56 0 01112 0v27M76 83V70a44 44 0 0188 0v13"/><rect x="49" y="87" width="33" height="63" rx="14"/><rect x="158" y="87" width="33" height="63" rx="14"/>'; break;
    case 'Home': shape = '<path d="M115 30h22v66h-22zM125 30l30-12M99 91h55l14 52H84z"/><rect x="73" y="142" width="108" height="20" rx="8"/><path class="screen" d="M108 104h37v27h-37z"/>'; break;
    case 'Phones': shape = '<rect x="83" y="19" width="75" height="147" rx="13"/><path class="screen" d="M90 37h61v110H90z"/><path d="M113 28h15m-11 128h7"/>'; break;
    case 'Kitchen': shape = '<path d="M72 32h82v119H72zM154 47h20v70h-20M88 51h45M85 121h56M66 152h107"/><path class="screen" d="M90 67h45v40H90z"/>'; break;
    case 'Gaming': shape = '<path d="M75 69h90c20 0 44 73 22 80-14 5-28-21-39-21H93c-14 0-25 25-40 21-20-6 2-80 22-80z"/><path d="M74 91v26m-13-13h26m65-13h1m16 14h1"/>'; break;
    case 'Toys': shape = '<path d="M41 106l27-27h89l27 27h18v34H38v-27zM83 79l17-24h40l26 24"/><circle cx="75" cy="138" r="16"/><circle cx="167" cy="138" r="16"/>'; break;
    case 'Streaming': shape = '<rect x="91" y="23" width="57" height="141" rx="24"/><circle cx="120" cy="73" r="17"/><path d="M115 40h10m-17 69h25m-25 15h25m-25 15h25"/>'; break;
    default: shape = '<rect x="79" y="40" width="82" height="119" rx="22"/><circle cx="120" cy="83" r="20"/><path d="M105 125h30m-30 13h30"/>';
  }
  return `<svg class="product-art" viewBox="0 0 240 185" aria-hidden="true"><ellipse class="shadow" cx="120" cy="169" rx="79" ry="7"/>${shape}</svg>`;
}
function verdict(deal) { return `<span class="verdict ${tier(deal)}"><span>●</span> ${deal.verdict}</span>`; }
function dealCard(deal) {
  return `<article class="deal-card"><a class="card-main" href="#/deal/${deal.id}" aria-label="See ${escape(deal.product)} deal"><div class="card-art"><span class="discount">−${deal.offPct}%</span>${illustration(deal)}<span class="category-tag">${deal.category}</span></div><div class="card-body"><div class="card-meta"><span>${deal.store}</span>${verdict(deal)}</div><h3>${escape(deal.product)}</h3><div class="price-row"><strong>${money(deal.sale)}</strong><del>${money(deal.usual)}</del><span>Save ${money(deal.saved)}</span></div></div></a><div class="card-foot"><span title="${escape(deal.checkedVia)}">✓ Checked 28 Nov · ${deal.checkedVia.startsWith('QRazy') ? 'QRazy Deals' : deal.checkedVia.startsWith('Best Buy') ? 'Best Buy + HM Journal' : '9to5Toys'}</span><a href="${escape(deal.url)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escape(deal.product)} at ${deal.store}">View deal ↗</a></div></article>`;
}
function filterChips(values, group) {
  return ['All', ...values].map(value => `<button class="chip ${state[group] === value ? 'active' : ''}" data-group="${group}" data-value="${value}" aria-pressed="${state[group] === value}">${value === 'All' ? 'All ' + (group === 'store' ? 'stores' : 'deals') : value}</button>`).join('');
}
function renderHome() {
  document.title = 'DealHound — Real Black Friday deals';
  root.innerHTML = `<section class="hero"><div><p class="eyebrow">THE BLACK FRIDAY SHORTLIST</p><h1>Sniff out the <em>real savings.</em></h1><p class="hero-copy">Less sale noise. More actual deals.<br>Hand-checked prices, named sources, and an honest verdict on every find.</p></div><div class="hero-stamp"><span>CHECKED BY HAND</span><strong>18<span>good finds.</span></strong><small>ZERO INFLATED WAS-PRICES</small></div></section><div class="stats"><span><b>18</b> verified deals</span><span>Up to <b>70%</b> off</span><span><b>$3,769.90</b> total saved <small title="Sum of the savings on all 18 deals.">ⓘ</small></span><span class="checked"><i></i> Prices checked <b>28 Nov 2026</b></span></div><section class="finder" aria-label="Find deals"><div class="search-row"><label class="search"><span>⌕</span><input id="search" type="search" placeholder="Search products or stores…" aria-label="Search products or stores" value="${escape(state.search)}"><kbd>/</kbd></label><label class="select-label">Min. discount<select id="discount"><option value="0">Any discount</option><option value="25">25%+ off</option><option value="40">40%+ off</option><option value="50">50%+ off</option></select></label><label class="select-label">Sort by<select id="sort"><option value="percent">Biggest % off</option><option value="saved">Biggest $ saved</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div><div class="chip-row" id="categories">${filterChips(categories, 'category')}</div><div class="store-row"><span class="filter-label">SHOP AT</span><div class="chip-row" id="stores">${filterChips(['Amazon', 'Walmart', 'Best Buy'], 'store')}</div><button id="reset" class="reset">Reset filters ↺</button></div></section><section class="results" aria-label="Deal results"><div class="results-heading"><h2>Your next great find<span id="count"></span></h2><span class="results-note">Real prices. Ranked by savings.</span></div><div id="grid" class="grid" aria-live="polite"></div></section><aside class="how"><div class="how-icon">✓</div><div><h2>Good prices deserve a paper trail.</h2><p><b>How we check:</b> Every price was verified from a named deals source on 28 Nov 2026. Inflated was-prices were left out. Gold marks a source-reported all-time low; green flags a strong deal. Open any find for its full evidence.</p></div></aside>`;
  document.querySelector('#discount').value = state.discount;
  document.querySelector('#sort').value = state.sort;
  document.querySelector('#search').addEventListener('input', event => { state.search = event.target.value; renderResults(); });
  for (const key of ['discount', 'sort']) document.querySelector('#' + key).addEventListener('change', event => { state[key] = key === 'discount' ? Number(event.target.value) : event.target.value; renderResults(); });
  root.querySelectorAll('[data-group]').forEach(button => button.addEventListener('click', () => {
    state[button.dataset.group] = button.dataset.value;
    root.querySelectorAll(`[data-group="${button.dataset.group}"]`).forEach(chip => { const active = chip.dataset.value === button.dataset.value; chip.classList.toggle('active', active); chip.setAttribute('aria-pressed', active); });
    renderResults();
  }));
  document.querySelector('#reset').addEventListener('click', () => { Object.assign(state, { search: '', category: 'All', store: 'All', discount: 0, sort: 'percent' }); renderHome(); });
  renderResults();
}
function renderResults() {
  const query = state.search.trim().toLowerCase();
  const matches = deals.filter(deal => (!query || (deal.product + ' ' + deal.store).toLowerCase().includes(query)) && (state.category === 'All' || deal.category === state.category) && (state.store === 'All' || deal.store === state.store) && deal.offPct >= state.discount);
  matches.sort((a, b) => state.sort === 'saved' ? b.saved - a.saved : state.sort === 'low' ? a.sale - b.sale : state.sort === 'high' ? b.sale - a.sale : b.offPct - a.offPct);
  document.querySelector('#count').textContent = `${matches.length} of 18 deals`;
  document.querySelector('#grid').innerHTML = matches.length ? matches.map(dealCard).join('') : '<div class="empty"><h3>No finds with these filters.</h3><p>Try a broader search, another category, or reset your filters above.</p></div>';
}
function renderDetail(deal) {
  document.title = deal.product + ' — DealHound';
  root.innerHTML = `<div class="detail-wrap"><a class="back" href="#/">← Back to all deals</a><div class="detail"><div class="detail-art"><span class="detail-kicker">THE DEALHOUND SHORTLIST</span>${illustration(deal)}<span class="detail-art-caption">${deal.category} / ${deal.store}<small>Original category illustration</small></span><span class="discount">−${deal.offPct}%</span></div><section class="detail-info"><div class="detail-meta"><span>${deal.store}</span><span>${deal.category}</span></div><h1>${escape(deal.product)}</h1><div class="detail-price"><strong>${money(deal.sale)}</strong><del>${money(deal.usual)}</del><span>−${deal.offPct}%</span></div><p class="saved">That's ${money(deal.saved)} back in your pocket.</p><div class="verdict-box">${verdict(deal)}<p>${escape(deal.verdictNote)}</p></div><a class="cta" href="${escape(deal.url)}" target="_blank" rel="noopener noreferrer">View deal at ${deal.store} <span>↗</span></a>${deal.url.endsWith('/black-friday') ? '<p class="link-note">Opens Best Buy’s Black Friday sale. Search for this product there; availability may vary.</p>' : ''}<div class="evidence"><span class="evidence-icon">✓</span><div><h2>Price checked 28 Nov 2026</h2><p>via ${escape(deal.checkedVia)}</p></div></div><p class="fine-print">All prices in USD. Price and stock may change after checking. Confirm the final price at the store.</p></section></div><div class="detail-bottom"><b>A sale badge isn't the whole story.</b><span>We keep the source, the usual price, and the verdict together so you can decide.</span><a href="#/">Explore all 18 finds →</a></div></div>`;
}
function route() {
  const match = /^#\/deal\/([^/]+)$/.exec(location.hash);
  const deal = match && deals.find(item => item.id === match[1]);
  if (deal) renderDetail(deal); else renderHome();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
document.addEventListener('keydown', event => { if (event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { const search = document.querySelector('#search'); if (search) { event.preventDefault(); search.focus(); } } });
route();
