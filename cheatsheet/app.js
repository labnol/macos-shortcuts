// Draws the cheatsheet: tabs, the keyboard layer, the shortcut cards and the alias-only commands, filtered by tab and search

const SHORTCUTS = sheetItems();
const QUICK_LAUNCH_ALIASES = sheetAliases();
const LAYER_MAPS = sheetLayers();
const TOAST_MS = 1400;
const ALIAS_TABS = ['all', 'dev', 'actions']; // Tabs that also list the alias-only commands

const state = { cat: 'all', layer: 'apps', query: '' };

const tabsContainer = $('tabsContainer');
const keyboardSection = $('keyboardSection');
const layerSwitchers = $('layerSwitchers');
const keyboardMount = $('keyboardMount');
const contentMount = $('contentMount');
const emptyState = $('emptyState');
const searchInput = $('searchInput');
const clearSearch = $('clearSearch');
const toggleAliases = $('toggleAliases');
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

const keyClasses = (key, mapping, isMod) => {
  const classes = ['kb-key'];
  if (isMod && !mapping) classes.push('kb-mod-active');
  else if (mapping) classes.push('active', COLOR_STYLES[mapping.color].bg, COLOR_STYLES[mapping.color].border);
  else classes.push('inactive');
  if (!state.query.trim()) return classes.join(' ');
  if (mapping) classes.push(matches(`${key.label} ${mapping.label} ${mapping.sub || ''} ${mapping.q}`) ? 'search-match' : 'search-dim');
  else if (!isMod) classes.push('search-dim');
  return classes.join(' ');
};

const keyCapHtml = (key, layer) => {
  const mapping = layer.keys[key.id];
  const isMod = layer.mods.includes(key.id);
  const text = mapping ? COLOR_STYLES[mapping.color].text : 'text-slate-500';
  const attributes = mapping ? `data-query="${escapeHtml(mapping.q)}" title="Filter: ${escapeHtml(mapping.label)}"` : '';
  const sub = mapping?.sub ? `<div class="text-[8px] font-medium leading-tight text-slate-600 truncate">${escapeHtml(mapping.sub)}</div>` : '';
  const body = mapping
    ? `<div class="mt-auto"><div class="text-[9.5px] font-semibold leading-tight text-slate-900 truncate">${escapeHtml(mapping.label)}</div>${sub}</div>`
    : isMod
      ? '<div class="mt-auto text-[8px] font-bold text-emerald-700 leading-none">HOLD</div>'
      : '';
  return [
    `<div class="${keyClasses(key, mapping, isMod)}" style="grid-column: span ${key.span} / span ${key.span};" ${attributes}>`,
    `<div class="text-[9.5px] font-bold leading-none ${text}">${escapeHtml(key.label)}</div>${body}</div>`,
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

// One pill to click on screen, one for paper
const aliasPillHtml = (alias, extra = '') =>
  [
    `<button data-alias="${escapeHtml(alias)}" class="alias-pill kbd-alias hover:bg-slate-200 hover:text-slate-900 transition no-print ${extra}" title="Copy alias '${escapeHtml(alias)}'">${escapeHtml(alias)}</button>`,
    `<span class="alias-pill kbd-alias hidden print-only ${extra}">${escapeHtml(alias)}</span>`,
  ].join('');

const keysHtmlFor = (keys) =>
  keys.map((key) => `<span class="kbd ${key === 'Hyper' ? 'kbd-hyper' : ''}">${escapeHtml(key)}</span>`).join('<span class="text-slate-300 text-[9px] font-bold">+</span>');

const cardHtml = (item) =>
  [
    `<div class="shortcut-card bg-white rounded-lg border border-slate-200 ${COLOR_STYLES[item.color].accent} px-3 py-2 shadow-sm hover:shadow transition flex items-center justify-between gap-2">`,
    `<span class="text-[13px] font-semibold text-slate-900 leading-tight truncate" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</span>`,
    `<div class="flex items-center gap-1 shrink-0">${keysHtmlFor(item.keys)}${item.alias ? aliasPillHtml(item.alias) : ''}</div></div>`,
  ].join('');

const aliasCardHtml = ({ alias, label, color }) =>
  [
    `<div class="shortcut-card bg-white rounded-lg border border-slate-200 ${COLOR_STYLES[color].accent} px-2.5 py-1.5 shadow-sm flex items-center justify-between gap-1.5">`,
    `<span class="text-xs font-medium text-slate-800 truncate" title="${escapeHtml(label)}">${escapeHtml(label)}</span>${aliasPillHtml(alias, 'shrink-0')}</div>`,
  ].join('');

const sectionHtml = (title, count, gridClasses, cards, extra = '') =>
  [
    `<section class="category-section ${extra}">`,
    `<h2 class="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5"><span>${title}</span><span class="text-[10px] font-medium text-slate-400">(${count})</span></h2>`,
    `<div class="cards-grid grid ${gridClasses} gap-2">${cards}</div>`,
    '</section>',
  ].join('');

const renderCards = () => {
  const shown = SHORTCUTS.filter(
    (item) => (state.cat === 'all' || item.cat === state.cat) && matches(`${item.name} ${item.keys.join(' ')} ${item.alias} ${item.group}`)
  );
  const aliasesShown = ALIAS_TABS.includes(state.cat) && toggleAliases.checked;
  const aliases = aliasesShown ? QUICK_LAUNCH_ALIASES.filter(({ alias, label }) => matches(`${alias} ${label}`)) : [];
  emptyState.classList.toggle('hidden', shown.length + aliases.length > 0);
  // By tab as well, or Chrome's in-app keys would join the Chrome action under Actions
  const groups = [...Map.groupBy(shown, (item) => `${item.cat} ${item.group}`).values()].map((items) =>
    sectionHtml(escapeHtml(items[0].group), items.length, 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4', items.map(cardHtml).join(''))
  );
  const quickLaunch = aliases.length
    ? sectionHtml('Quick Launch Aliases (&#8984; Space)', aliases.length, 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6', aliases.map(aliasCardHtml).join(''), 'alias-only-section')
    : '';
  contentMount.innerHTML = groups.join('') + quickLaunch;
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
  const pill = target.closest('[data-alias]');
  if (pill) copyAlias(pill.dataset.alias);
});

toggleAliases.addEventListener('change', () => {
  document.body.classList.toggle('hide-aliases', !toggleAliases.checked);
  renderCards();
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
