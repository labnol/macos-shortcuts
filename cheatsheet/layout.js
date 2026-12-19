// The cheatsheet's fixed parts: tabs, the keyboard's shape, the layers' titles and the colour classes

// Each tab shows its cards and the keyboard layer named here. In apps has no keyboard
const SHEET_TABS = [
  { id: 'all', label: 'All', layer: 'apps' },
  { id: 'apps', label: 'Apps', layer: 'apps' },
  { id: 'actions', label: 'Actions', layer: 'actions' },
  { id: 'windows', label: 'Windows', layer: 'windows' },
  { id: 'ai', label: 'AI', layer: 'ai' },
  { id: 'dictation', label: 'Dictation', layer: 'dictation' },
  { id: 'captures', label: 'Captures', layer: 'captures' },
  { id: 'dev', label: 'In apps', layer: null },
];

/* Physical Mac Keyboard Rows (total span per row = 60 units) */
const KB_LAYOUT = [
  [
    { id: '`', label: '`', span: 4 }, { id: '1', label: '1', span: 4 }, { id: '2', label: '2', span: 4 },
    { id: '3', label: '3', span: 4 }, { id: '4', label: '4', span: 4 }, { id: '5', label: '5', span: 4 },
    { id: '6', label: '6', span: 4 }, { id: '7', label: '7', span: 4 }, { id: '8', label: '8', span: 4 },
    { id: '9', label: '9', span: 4 }, { id: '0', label: '0', span: 4 }, { id: '-', label: '-', span: 4 },
    { id: '=', label: '=', span: 4 }, { id: 'delete', label: 'delete', span: 8 }
  ],
  [
    { id: 'tab', label: 'tab', span: 6 }, { id: 'Q', label: 'Q', span: 4 }, { id: 'W', label: 'W', span: 4 },
    { id: 'E', label: 'E', span: 4 }, { id: 'R', label: 'R', span: 4 }, { id: 'T', label: 'T', span: 4 },
    { id: 'Y', label: 'Y', span: 4 }, { id: 'U', label: 'U', span: 4 }, { id: 'I', label: 'I', span: 4 },
    { id: 'O', label: 'O', span: 4 }, { id: 'P', label: 'P', span: 4 }, { id: '[', label: '[', span: 4 },
    { id: ']', label: ']', span: 4 }, { id: '\\', label: '\\', span: 6 }
  ],
  [
    { id: 'caps', label: 'caps lock', span: 7 }, { id: 'A', label: 'A', span: 4 }, { id: 'S', label: 'S', span: 4 },
    { id: 'D', label: 'D', span: 4 }, { id: 'F', label: 'F', span: 4 }, { id: 'G', label: 'G', span: 4 },
    { id: 'H', label: 'H', span: 4 }, { id: 'J', label: 'J', span: 4 }, { id: 'K', label: 'K', span: 4 },
    { id: 'L', label: 'L', span: 4 }, { id: ';', label: ';', span: 4 }, { id: "'", label: "'", span: 4 },
    { id: 'return', label: 'return', span: 9 }
  ],
  [
    { id: 'lshift', label: '⇧ shift', span: 9 }, { id: 'Z', label: 'Z', span: 4 }, { id: 'X', label: 'X', span: 4 },
    { id: 'C', label: 'C', span: 4 }, { id: 'V', label: 'V', span: 4 }, { id: 'B', label: 'B', span: 4 },
    { id: 'N', label: 'N', span: 4 }, { id: 'M', label: 'M', span: 4 }, { id: ',', label: ',', span: 4 },
    { id: '.', label: '.', span: 4 }, { id: '/', label: '/', span: 4 }, { id: 'rshift', label: '⇧ shift', span: 11 }
  ],
  [
    { id: 'fn', label: 'fn', span: 5 }, { id: 'ctrl', label: '⌃ ctrl', span: 5 }, { id: 'lopt', label: '⌥ opt', span: 5 },
    { id: 'lcmd', label: '⌘ cmd', span: 6 }, { id: 'space', label: 'space', span: 17 },
    { id: 'rcmd', label: '⌘ cmd', span: 6 }, { id: 'ropt', label: '⌥ opt', span: 5 },
    { id: 'left', label: '←', span: 3 }, { id: 'updown', label: '↑ / ↓', span: 5 }, { id: 'right', label: '→', span: 3 }
  ]
];

// What to hold for each keyboard layer. mods maps the KB_LAYOUT ids to light up to their family: hyper, shift, window, capture or talk. Each family keeps one colour on every layer (style.css), so the bottom row reads the same everywhere
const LAYER_INFO = {
  apps: { label: 'Apps', title: 'Apps Layer', subtitle: 'Hold Caps Lock (Hyper) + Key · Add ⇧ Shift for secondary app', mods: { caps: 'hyper', lshift: 'shift', rshift: 'shift' } },
  actions: { label: 'Actions', title: 'Actions Layer', subtitle: 'Hold Caps Lock (Hyper) + Key · Add ⇧ Shift for second action', mods: { caps: 'hyper', lshift: 'shift', rshift: 'shift' } },
  windows: { label: 'Windows', title: 'Window Management Layer', subtitle: 'Hold Control (⌃) + Option (⌥) + Key', mods: { ctrl: 'window', lopt: 'window', ropt: 'window' } },
  ai: { label: 'AI', title: 'AI Layer', subtitle: 'Hold Caps Lock (Hyper) + Key · Add ⇧ Shift for secondary action', mods: { caps: 'hyper', lshift: 'shift', rshift: 'shift', fn: 'talk' } },
  dictation: { label: 'Dictation', title: 'Dictation Layer', subtitle: 'Hold fn / Right ⌘ / Right ⌥ for hold-to-talk · Hyper for hands-free', mods: { caps: 'hyper', fn: 'talk', rcmd: 'talk', ropt: 'talk' } },
  captures: { label: 'Captures', title: 'Captures Layer', subtitle: '⇧⌘ + Number for screenshots · Hold Caps Lock (Hyper) for copy, Lens & OCR', mods: { caps: 'hyper', lshift: 'capture', rshift: 'capture', lcmd: 'capture', rcmd: 'capture' } },
};

const COLOR_STYLES = {
  ai: { text: 'text-purple-800', accent: 'accent-ai', top: 'top-ai' },
  comms: { text: 'text-pink-800', accent: 'accent-comms', top: 'top-comms' },
  search: { text: 'text-blue-800', accent: 'accent-search', top: 'top-search' },
  code: { text: 'text-amber-900', accent: 'accent-code', top: 'top-code' },
  sys: { text: 'text-emerald-900', accent: 'accent-sys', top: 'top-sys' },
};
