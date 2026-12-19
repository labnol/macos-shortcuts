// Builds the cheatsheet's cards and keyboards from guide/bindings.js, so they follow every key change

// The guide's colour categories, folded into the cheatsheet's five
const SHEET_COLOURS = { ai: 'ai', voice: 'ai', handsfree: 'ai', chat: 'comms', search: 'search', code: 'code' };

// The guide's key names, as KB_LAYOUT ids. Up and Down share one key there
const SHEET_KEY_IDS = {
  Caps: 'caps',
  Shift: 'lshift',
  'Right Shift': 'rshift',
  Control: 'ctrl',
  Option: 'lopt',
  'Right Option': 'ropt',
  Cmd: 'lcmd',
  'Right Cmd': 'rcmd',
  Space: 'space',
  Enter: 'return',
  Delete: 'delete',
  Tab: 'tab',
  Left: 'left',
  Right: 'right',
  Up: 'updown',
  Down: 'updown',
};

const TAB_OF_CONTEXT = { [APPS]: 'apps', [ACTIONS]: 'actions', [WINDOWS]: 'windows', [DICTATION]: 'ai', [AI]: 'ai', [CAPTURES]: 'captures' };

// The rows drawn on each keyboard layer
const LAYER_ROWS = {
  apps: () => rowsIn(APPS).filter(placeOf),
  actions: () => shownIn(ACTIONS, ACTIONS),
  windows: () => rowsIn(WINDOWS).filter(placeOf),
  ai: () => [...new Set([...rowsIn(DICTATION), ...rowsIn(AI)])].filter(placeOf),
  captures: () => rowsIn(CAPTURES).filter(placeOf),
};

const colourOf = (row) => SHEET_COLOURS[row.c] ?? 'sys';

// In-app shortcuts and alias-only commands go together, as neither is on a keyboard
const tabOf = (row) => (row.k && TAB_OF_CONTEXT[contextOf(row)]) || 'dev';

const groupOf = (row) => (row.g === APPS && placeOf(row)?.layer === 'Hyper+Shift' ? 'Apps with Shift' : row.g);

const keyLabel = (key) => SYMBOLS[key] || key;

const keysOf = (row) => {
  if (!row.k) return ['⌘ Space']; // Open Raycast, then type the alias
  const gesture = gestureOf(row.k);
  if (gesture) return [`${gesture[0]} ${keyLabel(gesture[1])}`];
  const steps = row.k.split(' > ');
  if (steps.length > 1) return [steps.join(' then ')];
  return row.k.split('+').map(keyLabel);
};

const itemOf = (row, cat, group) => ({ group, cat, color: colourOf(row), name: row.t, keys: keysOf(row), alias: row.a, desc: row.n });

const tabIndex = ({ cat }) => SHEET_TABS.findIndex(({ id }) => id === cat);

/** @returns the cards: the weekly plan first, then every shortcut in tab order, so All lists groups as the tabs do */
const sheetItems = () => [
  ...PLAN.flatMap(([week, ids]) => ids.map((id) => itemOf(findRow(id), 'quickstart', `Quick Start: ${week}`))),
  ...BINDINGS.map((row) => itemOf(row, tabOf(row), groupOf(row))).toSorted((a, b) => tabIndex(a) - tabIndex(b)),
];

// ⇧ marks the Hyper Shift shortcut on a key, and a gesture says how to press it
const markOf = (row) => {
  if (placeOf(row).layer === 'Hyper+Shift') return '⇧ ';
  const gesture = gestureOf(row.k);
  return gesture ? `${gesture[0]}: ` : '';
};

// One key can carry two shortcuts. The one with fewer modifiers is the label, the other the line below it
const layerKeys = (rows) => {
  const fewerFirst = rows.toSorted((a, b) => placeOf(a).layer.split('+').length - placeOf(b).layer.split('+').length);
  const byKey = Map.groupBy(fewerFirst, (row) => SHEET_KEY_IDS[placeOf(row).key] ?? placeOf(row).key);
  return Object.fromEntries(
    [...byKey].map(([id, [first, second]]) => [
      id,
      { label: markOf(first) + nameOf(first), sub: second && markOf(second) + nameOf(second), color: colourOf(first), q: first.t },
    ])
  );
};

/** @returns each keyboard layer: LAYER_INFO plus the keys drawn on it */
const sheetLayers = () =>
  Object.fromEntries(Object.entries(LAYER_INFO).map(([id, info]) => [id, { ...info, keys: layerKeys(LAYER_ROWS[id]()) }]));
