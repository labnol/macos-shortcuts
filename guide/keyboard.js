const KEY_ORDER = KEY_ROWS.flat().map(([key]) => key);
const BOARD_KEYS = new Set(KEY_ORDER);

const view = { context: APPS, layer: 'Hyper', selected: null, held: null };

const pageOf = (row) => Object.keys(PAGE_TASKS).find((page) => PAGE_TASKS[page].some(([, ids]) => ids.includes(row.i)));

// Actions holds only what no other page shows, so a key is not drawn twice
const contextOf = (row) => {
  if (row.s === APP_REFERENCE) return row.g;
  if (row.g === APPS) return APPS;
  return pageOf(row) ?? ACTIONS;
};

const pageSections = (page) => PAGE_TASKS[page].map(([title, ids]) => [title, ids.map(findRow)]);

const rowsIn = (context) => {
  if (context === WINDOWS) return BINDINGS.filter((row) => row.g === WINDOWS);
  if (PAGE_TASKS[context]) return pageSections(context).flatMap(([, rows]) => rows);
  return BINDINGS.filter((row) => contextOf(row) === context);
};

/** A layer is what you hold or press first: "Hyper+Shift", "G >", "Double-tap", or "" for a bare key. */
const placeOf = (row) => {
  const gesture = gestureOf(row.k);
  if (gesture) return { key: gesture[1], layer: gesture[0] };
  const steps = row.k.split(' > ');
  const held = steps.pop().split('+');
  const key = held.pop();
  if (!BOARD_KEYS.has(key)) return null;
  if (steps.length) return { key, layer: `${steps.join(' > ')} >` };
  return { key, layer: MODIFIERS.filter((modifier) => held.includes(modifier)).join('+') };
};

const layersIn = (context) => {
  const rows = rowsIn(context).filter(placeOf);
  if (context === CAPTURES) {
    // Other sets, such as Hyper with Shift, would replace a key already on the overlay
    const shown = OVERLAY_SETS.map(({ layer }) => layer);
    return [[OVERLAY, rows.filter((row) => shown.includes(placeOf(row).layer))]];
  }
  // The Actions keyboard is for Caps Lock. Its few other keys, such as ⌘ Space, stay in the lists
  if (context === ACTIONS) return [[context, rows.filter((row) => placeOf(row).layer.startsWith('Hyper'))]];
  if (ONE_BOARD.includes(context)) return [[context, rows]];
  return [...Map.groupBy(rows, (row) => placeOf(row).layer)];
};

const layerName = (layer) => {
  if (!layer) return 'No modifier';
  if (layer.endsWith(' >')) return `${layer.slice(0, -2)} then`;
  return layer.split('+').map((key) => SYMBOLS[key] || key).join(' ');
};

const litKeys = (layer) => {
  if (layer === OVERLAY) return OVERLAY_SETS.flatMap((set) => litKeys(set.layer));
  if (layer.endsWith(' >')) return [layer.slice(0, -2)];
  return layer.split('+').flatMap((key) => HELD_KEYS[key] || key);
};

const overlayColour = (key, row) =>
  OVERLAY_SETS.find(({ layer }) => (row ? placeOf(row).layer === layer : litKeys(layer).includes(key)))?.colour;

// Hyper is ✦, so the keys on a one-board page have room for their labels
const holdHtml = (row) => `<em>${(gestureOf(row.k)?.[0] || layerName(placeOf(row).layer)).replace('Hyper', '✦')}</em>`;

const nameOf = (row) => row.l || row.t.replace(/^(Switch to|Open|Go to) /, '');

/** Each shortcut on the key, with what to hold, when the page has one board. */
const captionHtml = (keyRows, layer) => {
  const [row] = keyRows;
  if (!ONE_BOARD.includes(layer)) return escapeHtml(nameOf(row));
  if (keyRows.length === 1) return holdHtml(row) + escapeHtml(nameOf(row));
  // One app held and double-tapped. A line in another colour colours the key from there down
  if (keyRows.every((item) => nameOf(item) === nameOf(row))) {
    const lines = keyRows.map((item) => `<i${item.c === row.c ? '' : ` class="wash tone-${item.c}"`}>${holdHtml(item)}</i>`);
    return lines.join('') + escapeHtml(nameOf(row));
  }
  return keyRows.map((item) => `<i>${holdHtml(item)} ${escapeHtml(nameOf(item))}</i>`).join('');
};

// A short mark leaves room for the label. Sets without one show their modifiers
const overlayHoldHtml = (row) => {
  const mark = OVERLAY_SETS.find(({ layer }) => layer === placeOf(row).layer)?.mark;
  return mark ? `<em class="mark">${mark}</em>` : holdHtml(row);
};

// The overlay shows one shortcut per key, so light K for both Hyper K and Hyper Shift K
const isChosen = (row, key, layer) =>
  row === view.selected || (layer === OVERLAY && view.selected && placeOf(view.selected)?.key === key);

const keyHtml = ([key, width, legend = key], rows, layer) => {
  const keyRows = rows.get(key) ?? [];
  const [row] = keyRows;
  const lit = litKeys(layer).includes(key);
  const hyper = key === 'Caps' && ONE_BOARD.includes(layer) && [...rows.values()].flat().some((item) => placeOf(item).layer.startsWith('Hyper'));
  const classes = [
    'key',
    lit && 'lit',
    hyper && 'hyper',
    legend !== key && 'wide',
    keyRows.some((item) => isChosen(item, key, layer)) && 'chosen',
    layer === OVERLAY && overlayColour(key, row),
    layer !== OVERLAY && CATEGORIES[row?.c] && `tone-${row.c}`,
  ];
  const attributes = `class="${classes.filter(Boolean).join(' ')}" style="--u:${width}"`;
  const hint = key === 'Caps' && lit ? '<small>Hold for Hyper, tap for Escape</small>' : '';
  if (hyper) return `<div ${attributes}><b>${escapeHtml(legend)} ✦</b><small>Hold (Hyper key)</small></div>`;
  if (!row) return `<div ${attributes}><b>${escapeHtml(legend)}</b>${hint}</div>`;
  const label = `<b>${escapeHtml(SYMBOLS[key] || legend)}${layer === OVERLAY ? overlayHoldHtml(row) : ''}</b>`;
  return [
    `<button ${attributes} data-id="${escapeHtml(row.i)}" aria-label="${escapeHtml(`${row.k}: ${row.t}`)}">`,
    `${label}${pictureHtml(row)}<span>${captionHtml(keyRows, layer)}</span></button>`,
  ].join('');
};

const renderDock = () => {
  $('dock').innerHTML = CONTEXTS.map(
    ({ id, icon }) =>
      `<button data-context="${id}" aria-pressed="${id === view.context}">${iconHtml(icon)}<span>${id}</span></button>`
  ).join('');
};

const shownIn = (context, layer) => layersIn(context).find(([name]) => name === layer)[1];

const keyboardHtml = (shown, layer) => {
  // One-board pages can put two shortcuts on a key. Hyper goes above Hyper Shift, whatever order the page lists them in
  const hyperFirst = shown.toSorted((a, b) => placeOf(a).layer.split('+').length - placeOf(b).layer.split('+').length);
  const rows = Map.groupBy(hyperFirst, (row) => placeOf(row).key);
  return KEY_ROWS.map(
    (keys) => `<div class="keyrow">${keys.map((key) => keyHtml(key, rows, layer)).join('')}</div>`
  ).join('');
};

const boardHtml = (context, layer) => keyboardHtml(shownIn(context, layer), layer);

const legendHtml = () => {
  const sets = OVERLAY_SETS.map(
    ({ colour, name, hold, mark = '' }) => `<span class="${colour}">${mark} ${name}</span> ${hold}`
  );
  return `<p class="legend">${sets.join(' ')} <span class="green">✦ ⇧</span> Add Shift: K shares the window, L searches with Siri, X reads a copied image</p>`;
};

const HOLD_HTML = {
  Hyper: '<b>Hold <span class="green">Caps Lock</span>, then press a key</b>',
  'Hyper+Shift': '<b>Hold <span class="green">Caps Lock</span> and <span class="green">Shift</span>, then press a key</b>',
};

const categoryLegendHtml = (shown, layer) => {
  const badges = Object.entries(CATEGORIES)
    .filter(([category]) => shown.some((row) => row.c === category))
    .map(([category, name]) => `<span class="tone-${category}">${name}</span>`);
  if (!badges.length) return '';
  const hold = HOLD_HTML[layer] ?? '';
  const others = shown.some((row) => !CATEGORIES[row.c]) ? '<span class="white">Everything else</span>' : '';
  return `<p class="legend badges">${hold}${badges.join('')}${others}</p>`;
};

/** The title is for paper, where no tab shows which keyboard this is. */
const headingHtml = (context, layer) => {
  if (layer === OVERLAY || ONE_BOARD.includes(layer)) return '';
  const legend = categoryLegendHtml(shownIn(context, layer), layer);
  return legend && `<h2>${context}</h2>${legend}`;
};

const drawBoard = (context, layer) => {
  $('heading').innerHTML = headingHtml(context, layer);
  $('board').innerHTML = boardHtml(context, layer);
};

const renderBoard = () => {
  if (view.held?.rows) {
    $('heading').innerHTML = categoryLegendHtml(view.held.rows, view.held.layer);
    $('board').innerHTML = keyboardHtml(view.held.rows, view.held.layer);
    return;
  }
  const { context, layer } = view.held || view;
  drawBoard(context, layer);
  if (layer === OVERLAY) {
    $('layers').innerHTML = legendHtml();
    return;
  }
  if (ONE_BOARD.includes(layer)) {
    $('layers').innerHTML = `<p class="legend">${TIPS[layer]}</p>`;
    return;
  }
  $('layers').innerHTML = layersIn(context)
    .map(
      ([name, { length }]) =>
        `<button data-layer="${escapeHtml(name)}" aria-pressed="${name === layer}">${escapeHtml(layerName(name))} <small>${length}</small></button>`
    )
    .join('');
};

const renderReadout = () => {
  const row = view.selected;
  if (!row) {
    $('readout').innerHTML =
      '<p>Choose a key to see what it does. Hold real modifier keys, such as Caps Lock, and the keyboard shows that set.</p>';
    return;
  }
  const alias = row.a ? `<span>${row.k ? 'or ' : ''}${kbdHtml('Cmd')}${kbdHtml('Space')} ${aliasHtml(row.a)}</span>` : '';
  $('readout').innerHTML = `${pictureHtml(row)}<strong>${escapeHtml(row.t)}</strong>${row.k ? keysHtml(row.k) : ''}${alias}<p>${escapeHtml(row.n)}</p>`;
};

// Switches app and layer if the row is not in the current one
const selectRow = (row) => {
  view.selected = row;
  if (!rowsIn(view.context).includes(row)) view.context = contextOf(row);
  const layers = layersIn(view.context);
  view.layer = (layers.find(([, rows]) => rows.includes(row)) || layers[0])[0];
  renderDock();
  renderBoard();
  renderReadout();
};

const selectContext = (context) => {
  Object.assign(view, { context, layer: layersIn(context)[0][0], selected: null });
  renderDock();
  renderBoard();
  renderReadout();
};

const selectLayer = (layer) => {
  Object.assign(view, { layer, selected: null });
  renderBoard();
  renderReadout();
};

const globalRows = (layer) => BINDINGS.filter((row) => row.s !== APP_REFERENCE && placeOf(row)?.layer === layer);

// Global shortcuts still work inside an app, so show them all when the app has no such layer
const holdLayer = (layer) => {
  const rows = globalRows(layer);
  if (!layer) view.held = null;
  else if (layersIn(view.context).some(([name]) => name === layer)) view.held = { context: view.context, layer };
  else view.held = rows.length ? { layer, rows } : null;
  renderBoard();
};
