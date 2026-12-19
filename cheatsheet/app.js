// Draws the cheatsheet: tabs, the keyboard layer and the shortcut cards, filtered by tab and search

const SHORTCUTS = sheetItems();
const LAYER_MAPS = sheetLayers();

const state = { cat: 'all', layer: 'apps', query: '' };

const tabsContainer = $('tabsContainer');
const keyboardSection = $('keyboardSection');
const layerSwitchers = $('layerSwitchers');
const keyboardMount = $('keyboardMount');
const contentMount = $('contentMount');
const emptyState = $('emptyState');
const searchInput = $('searchInput');
const clearSearch = $('clearSearch');

const renderTabs = () => {
  tabsContainer.innerHTML = SHEET_TABS.map(({ id, label }) => {
    const style = id === state.cat ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100';
    return `<button data-cat="${id}" class="px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${style}">${label}</button>`;
  }).join('');
};

const renderLayerSwitchers = () => {
  layerSwitchers.innerHTML = Object.entries(LAYER_MAPS)
    .map(([id, { label }]) => {
      const style = state.layer === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900';
      return `<button data-layer="${id}" class="px-2 py-0.5 rounded-md text-[11px] font-semibold transition ${style}">${label}</button>`;
    })
    .join('');
};

const matches = (text) => text.toLowerCase().includes(state.query.trim().toLowerCase());

// A modifier is tinted in its family colour, even when it has its own shortcut such as hold fn. Other keys with a shortcut are white cards
const keyClasses = (key, mapping, family) => {
  const classes = ['kb-key'];
  if (family) classes.push('mod', `mod-${family}`);
  if (mapping) classes.push('active');
  if (mapping && !family) classes.push('action', COLOR_STYLES[mapping.color].top);
  if (!mapping && !family) classes.push('inactive');
  if (!state.query.trim()) return classes.join(' ');
  if (mapping) classes.push(matches(`${key.label} ${mapping.label} ${mapping.sub || ''} ${mapping.q}`) ? 'search-match' : 'search-dim');
  else if (!family) classes.push('search-dim');
  return classes.join(' ');
};

const keyCapHtml = (key, layer) => {
  const mapping = layer.keys[key.id];
  const family = layer.mods[key.id];
  const text = family ? '' : mapping ? COLOR_STYLES[mapping.color].text : 'text-slate-500';
  const icon = mapping?.icon && !family ? iconHtml(mapping.icon) : '';
  const attributes = mapping ? `data-query="${escapeHtml(mapping.q)}" title="Filter: ${escapeHtml(mapping.label)}"` : '';
  const sub = mapping?.sub ? `<div class="text-[8px] font-medium leading-tight text-slate-600 truncate">${escapeHtml(mapping.sub)}</div>` : '';
  const body = mapping
    ? `<div class="mt-auto"><div class="text-[9.5px] font-semibold leading-tight text-slate-900 truncate">${escapeHtml(mapping.label)}</div>${sub}</div>`
    : family
      ? '<div class="mt-auto text-[8px] font-bold leading-none">HOLD</div>'
      : '';
  return [
    `<div class="${keyClasses(key, mapping, family)}" style="grid-column: span ${key.span} / span ${key.span};" ${attributes}>`,
    `<div class="text-[9.5px] font-bold leading-none ${text}">${escapeHtml(key.label)}</div>${icon}${body}</div>`,
  ].join('');
};

const renderKeyboard = () => {
  const layer = LAYER_MAPS[state.layer];
  const hidden = !layer || state.cat === 'dev';
  keyboardSection.classList.toggle('md:hidden', hidden);
  if (hidden) return;
  $('keyboardTitle').textContent = layer.title;
  $('keyboardSubtitle').textContent = layer.subtitle;
  renderLayerSwitchers();
  keyboardMount.innerHTML = KB_LAYOUT.map((row) => `<div class="kb-row">${row.map((key) => keyCapHtml(key, layer)).join('')}</div>`).join('');
};

const keysHtmlFor = (keys) =>
  keys.map((key) => `<span class="kbd ${key === 'Hyper' ? 'kbd-hyper' : ''}">${escapeHtml(key)}</span>`).join('<span class="text-slate-300 text-[9px] font-bold">+</span>');

const cardHtml = (item) =>
  [
    `<div class="shortcut-card bg-white rounded-lg border border-slate-200 ${COLOR_STYLES[item.color].accent} px-3 py-2 shadow-sm hover:shadow transition flex items-center justify-between gap-2">`,
    `<span class="text-[13px] font-semibold text-slate-900 leading-tight truncate" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</span>`,
    `<div class="flex items-center gap-1 shrink-0">${keysHtmlFor(item.keys)}</div></div>`,
  ].join('');

const sectionHtml = (title, count, cards) =>
  [
    '<section class="category-section">',
    `<h2 class="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5"><span>${title}</span><span class="text-[10px] font-medium text-slate-400">(${count})</span></h2>`,
    `<div class="cards-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">${cards}</div>`,
    '</section>',
  ].join('');

const renderCards = () => {
  const shown = SHORTCUTS.filter(
    (item) => (state.cat === 'all' || item.cat === state.cat) && matches(`${item.name} ${item.keys.join(' ')} ${item.group}`)
  );
  emptyState.classList.toggle('hidden', shown.length > 0);
  // By tab as well, or Chrome's in-app keys would join the Chrome action under Actions
  const groups = [...Map.groupBy(shown, (item) => `${item.cat} ${item.group}`).values()].map((items) =>
    sectionHtml(escapeHtml(items[0].group), items.length, items.map(cardHtml).join(''))
  );
  contentMount.innerHTML = groups.join('');
};

const search = (query) => {
  state.query = query;
  searchInput.value = query;
  clearSearch.classList.toggle('hidden', !query);
  renderKeyboard();
  renderCards();
};

tabsContainer.addEventListener('click', ({ target }) => {
  const button = target.closest('[data-cat]');
  if (!button) return;
  state.cat = button.dataset.cat;
  state.layer = SHEET_TABS.find(({ id }) => id === state.cat).layer ?? state.layer;
  renderTabs();
  renderKeyboard();
  renderCards();
});

layerSwitchers.addEventListener('click', ({ target }) => {
  const button = target.closest('[data-layer]');
  if (!button) return;
  state.layer = button.dataset.layer;
  renderKeyboard();
});

keyboardMount.addEventListener('click', ({ target }) => {
  const key = target.closest('.kb-key.active');
  if (key) search(key.dataset.query);
});

searchInput.addEventListener('input', () => search(searchInput.value));

clearSearch.addEventListener('click', () => {
  search('');
  searchInput.focus();
});

$('printButton').addEventListener('click', () => window.print());

renderTabs();
renderKeyboard();
renderCards();
