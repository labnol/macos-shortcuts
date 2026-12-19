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

const TAB_OF_CONTEXT = { [APPS]: 'apps', [ACTIONS]: 'actions', [WINDOWS]: 'windows', [DICTATION]: 'dictation', [AI]: 'ai', [CAPTURES]: 'captures' };

// The rows drawn on each keyboard layer
const LAYER_ROWS = {
  apps: () => rowsIn(APPS).filter(placeOf),
  actions: () => shownIn(ACTIONS, ACTIONS),
  windows: () => rowsIn(WINDOWS).filter(placeOf),
  ai: () => rowsIn(AI).filter(placeOf),
  dictation: () => rowsIn(DICTATION).filter(placeOf),
  captures: () => rowsIn(CAPTURES).filter(placeOf),
};

const colourOf = (row) => SHEET_COLOURS[row.c] ?? 'sys';

// In-app shortcuts have no keyboard of their own
const tabOf = (row) => TAB_OF_CONTEXT[contextOf(row)] ?? 'dev';

const groupOf = (row) => (row.g === APPS && placeOf(row)?.layer === 'Hyper+Shift' ? 'Apps with Shift' : row.g);

// The title without the verb that every app switch and link repeats
const shortTitle = (row) => row.t.replace(/^(Switch to|Open|Go to) /, '');

const keyLabel = (key) => SYMBOLS[key] || key;

const keysOf = (row) => {
  const gesture = gestureOf(row.k);
  if (gesture) return [`${gesture[0]} ${keyLabel(gesture[1])}`];
  const steps = row.k.split(' > ');
  if (steps.length > 1) return [steps.join(' then ')];
  return row.k.split('+').map(keyLabel);
};

const itemOf = (row) => ({ group: groupOf(row), cat: tabOf(row), color: colourOf(row), name: shortTitle(row), keys: keysOf(row), alias: row.a });

const tabIndex = ({ cat }) => SHEET_TABS.findIndex(({ id }) => id === cat);

/** @returns a card per shortcut with a key, in tab order, so All lists groups as the tabs do */
const sheetItems = () =>
  BINDINGS.filter((row) => row.k)
    .map(itemOf)
    .toSorted((a, b) => tabIndex(a) - tabIndex(b));

/** @returns the commands with only a Raycast alias, for the Quick Launch section */
const sheetAliases = () => BINDINGS.filter((row) => !row.k && row.a).map((row) => ({ alias: row.a, label: shortTitle(row), color: colourOf(row) }));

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
