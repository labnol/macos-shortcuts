// Draws the cheatsheet: tabs, the keyboard layer and the shortcut cards, filtered by tab and search

const SHORTCUTS = sheetItems();
const LAYER_MAPS = sheetLayers();
const TOAST_MS = 1400;

const state = { cat: 'all', layer: 'apps', query: '' };

const tabsContainer = $('tabsContainer');
const keyboardSection = $('keyboardSection');
const layerSwitchers = $('layerSwitchers');
const keyboardMount = $('keyboardMount');
const contentMount = $('contentMount');
const emptyState = $('emptyState');
const searchInput = $('searchInput');
const clearSearch = $('clearSearch');
const toast = $('toast');

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.remove('opacity-0');
  setTimeout(() => toast.classList.add('opacity-0'), TOAST_MS);
};

const copyAlias = async (alias) => {
  await navigator.clipboard.writeText(alias);
  showToast(`Copied alias: ${alias}`);
};

const renderTabs = () => {
  tabsContainer.innerHTML = SHEET_TABS.map(({ id, label }) => {
    const style = id === state.cat ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100';
    return `<button data-cat="${id}" class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition ${style}">${label}</button>`;
  }).join('');
};

const renderLayerSwitchers = () => {
  layerSwitchers.innerHTML = Object.entries(LAYER_MAPS)
    .map(([id, { label }]) => {
      const style = state.layer === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900';
      return `<button data-layer="${id}" class="px-2.5 py-1 rounded-md text-xs font-semibold transition ${style}">${label}</button>`;
    })
    .join('');
};

const matches = (text) => text.toLowerCase().includes(state.query.trim().toLowerCase());

const keyClasses = (key, mapping, isMod) => {
  const classes = ['kb-key'];
  if (isMod) classes.push('kb-mod-active');
  else if (mapping) classes.push('active', COLOR_STYLES[mapping.color].bg, COLOR_STYLES[mapping.color].border);
  else classes.push('inactive');
  if (!state.query.trim() || isMod) return classes.join(' ');
  const hit = mapping && matches(`${key.label} ${mapping.label} ${mapping.sub || ''} ${mapping.q}`);
  classes.push(hit ? 'search-match' : 'search-dim');
  return classes.join(' ');
};

const keyCapHtml = (key, layer) => {
  const mapping = layer.keys[key.id];
  const isMod = layer.mods.includes(key.id);
  const text = mapping ? COLOR_STYLES[mapping.color].text : 'text-slate-500';
  const attributes = mapping ? `data-query="${escapeHtml(mapping.q)}" title="${escapeHtml(mapping.label)} — click to filter"` : '';
  const sub = mapping?.sub ? `<div class="text-[8.5px] font-medium leading-tight text-slate-600 truncate">${escapeHtml(mapping.sub)}</div>` : '';
  const body = mapping
    ? `<div class="mt-auto"><div class="text-[10px] font-semibold leading-tight text-slate-900 truncate">${escapeHtml(mapping.label)}</div>${sub}</div>`
    : isMod
      ? '<div class="mt-auto text-[8.5px] font-bold text-emerald-700 leading-none">HOLD</div>'
      : '';
  return [
    `<div class="${keyClasses(key, mapping, isMod)}" style="grid-column: span ${key.span} / span ${key.span};" ${attributes}>`,
    `<div class="text-[10px] font-bold leading-none ${text}">${escapeHtml(key.label)}</div>${body}</div>`,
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
  keys.map((key) => `<span class="kbd ${key === 'Hyper' ? 'kbd-hyper' : ''}">${escapeHtml(key)}</span>`).join('<span class="text-slate-300 text-[10px] font-bold">+</span>');

const cardHtml = (item) => {
  const alias = item.alias
    ? `<button data-alias="${escapeHtml(item.alias)}" class="kbd kbd-alias hover:bg-slate-200 hover:text-slate-900 transition no-print" title="Copy Raycast alias '${escapeHtml(item.alias)}'">${escapeHtml(item.alias)}</button><span class="kbd kbd-alias hidden print-only">${escapeHtml(item.alias)}</span>`
    : '';
  return [
    `<article class="shortcut-card bg-white rounded-xl border border-slate-200 ${COLOR_STYLES[item.color].accent} p-3.5 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-2.5">`,
    `<div><div class="flex items-start justify-between gap-2"><h3 class="text-sm font-semibold text-slate-900 leading-snug">${escapeHtml(item.name)}</h3>${alias}</div>`,
    `<p class="text-xs text-slate-500 mt-0.5 leading-snug">${escapeHtml(item.desc)}</p></div>`,
    `<div class="flex flex-wrap items-center gap-1 pt-1">${keysHtmlFor(item.keys)}</div></article>`,
  ].join('');
};

const sectionHtml = ([group, items]) =>
  [
    '<section class="category-section">',
    `<h2 class="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-2"><span>${escapeHtml(group)}</span><span class="text-[11px] font-medium text-slate-400">(${items.length})</span></h2>`,
    `<div class="cards-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">${items.map(cardHtml).join('')}</div>`,
    '</section>',
  ].join('');

const renderCards = () => {
  const shown = SHORTCUTS.filter(
    (item) => (state.cat === 'all' || item.cat === state.cat) && matches(`${item.name} ${item.desc} ${item.keys.join(' ')} ${item.alias} ${item.group}`)
  );
  emptyState.classList.toggle('hidden', shown.length > 0);
  contentMount.innerHTML = [...Map.groupBy(shown, (item) => item.group)].map(sectionHtml).join('');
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

contentMount.addEventListener('click', ({ target }) => {
  const alias = target.closest('[data-alias]');
  if (alias) copyAlias(alias.dataset.alias);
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
