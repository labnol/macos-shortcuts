// The cheatsheet's fixed parts: tabs, the keyboard's shape, the layers' titles and the colour classes

// Each tab shows its cards and the keyboard layer named here. In apps & aliases has no keyboard
const SHEET_TABS = [
  { id: 'all', label: 'All Shortcuts', layer: 'apps' },
  { id: 'quickstart', label: 'Quick Start', layer: 'actions' },
  { id: 'apps', label: 'Apps', layer: 'apps' },
  { id: 'actions', label: 'Actions', layer: 'actions' },
  { id: 'windows', label: 'Windows', layer: 'windows' },
  { id: 'ai', label: 'AI & Dictation', layer: 'ai' },
  { id: 'captures', label: 'Captures', layer: 'captures' },
  { id: 'dev', label: 'In apps & aliases', layer: null },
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

// What to hold for each keyboard layer. mods are the KB_LAYOUT ids drawn as held
const LAYER_INFO = {
  apps: { label: 'Apps', title: 'Apps Layer', subtitle: 'Hold Caps Lock (Hyper) + Key · Add ⇧ Shift for secondary app', mods: ['caps'] },
  actions: { label: 'Actions', title: 'Actions & Search Layer', subtitle: 'Hold Caps Lock (Hyper) + Key · Add ⇧ Shift for second action', mods: ['caps'] },
  windows: { label: 'Windows', title: 'Window Management Layer', subtitle: 'Hold Control (⌃) + Option (⌥) + Key', mods: ['ctrl', 'lopt', 'ropt'] },
  ai: { label: 'AI', title: 'AI & Dictation Layer', subtitle: 'Hold fn / Right ⌘ / Right ⌥ for Hold-to-Talk · Hold Caps Lock (Hyper) for chat, screen & writing', mods: ['caps'] },
  captures: { label: 'Captures', title: 'Screenshots & Captures Layer', subtitle: '⇧⌘ + Number for screenshots · Hold Caps Lock (Hyper) for copy, Lens, & OCR', mods: ['caps', 'lshift', 'lcmd'] },
};

const COLOR_STYLES = {
  ai:     { bg: 'bg-purple-50', border: 'border-purple-300', text: 'text-purple-800', dot: 'bg-cat-ai', accent: 'accent-ai' },
  comms:  { bg: 'bg-pink-50', border: 'border-pink-300', text: 'text-pink-800', dot: 'bg-cat-comms', accent: 'accent-comms' },
  search: { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-800', dot: 'bg-cat-search', accent: 'accent-search' },
  code:   { bg: 'bg-amber-50', border: 'border-amber-300', text: 'text-amber-900', dot: 'bg-cat-code', accent: 'accent-code' },
  sys:    { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-900', dot: 'bg-cat-sys', accent: 'accent-sys' },
};
