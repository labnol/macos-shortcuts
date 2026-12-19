const APP_REFERENCE = 'App reference'; // Rows with this source only work inside their own app

// The global shortcuts, split in two: switching to an app, and the actions
const APPS = 'Apps';
const ACTIONS = 'Actions';

const CAPTURES = 'Captures';

// Pages of their own, and groups in bindings.js
const AI = 'AI';
const DICTATION = 'Dictation';
const WINDOWS = 'Windows';

const CONTEXTS = [
  { id: APPS, icon: 'finder' },
  { id: ACTIONS, icon: 'raycast' },
  { id: DICTATION, icon: '🎙️' },
  { id: AI, icon: '✨' },
  { id: CAPTURES, icon: 'cleanshot' },
  { id: WINDOWS, icon: '🪟' },
  { id: 'Chrome', icon: 'chrome' },
  { id: 'Vimium', icon: 'vimium' },
  { id: 'Todoist', icon: 'todoist' },
  { id: 'Development', icon: 'vscode' },
];

// Fifteen shortcuts to learn first, five a week
const PLAN = [
  ['Week 1', ['app.chrome', 'app.build', 'app.rex', 'app.term', 'Apps.Option+Space']],
  ['Week 2', ['chrome.search-tabs', 'clipboard.history', 'todoist.quick-add', 'capture.save', 'gemini.speak']],
  ['Week 3', ['rect.D', 'rect.F', 'rect.G', 'gemini.share', 'gemini.mini']],
];

// The Captures page, grouped by what you want to do
const CAPTURE_TASKS = [
  ['Save or edit', ['media.shot', 'Capture & audio.Shift+Cmd+5', 'media.snag', 'media.hud', 'Capture & audio.Shift+Cmd+4']],
  ['Record, time or scroll', ['media.rec', 'media.timer', 'media.scroll']],
  ['Search or ask', ['siri.image', 'media.lens', 'Apps.Shift+Cmd+7', 'gemini.share', 'chatgpt.area']],
  ['Copy text', ['Capture & audio.Shift+Cmd+O', 'media.ocr']],
];

// The Dictation page. Every app has its own key, so they can be compared side by side
const DICTATION_TASKS = [
  ['Hold to talk', ['gemini.speak', 'claude.dictate', 'chatgpt.dictate']],
  ['Hands-free', ['dictation.toggle', 'chatgpt.handsfree']],
];

// The AI page, grouped by what you want to do
const AI_TASKS = [
  ['Start a chat', ['Apps.Option+Space', 'gemini.mini', 'application.gpt', 'application.claude', 'gemini.full']],
  ['Start by voice', ['claude.voice', 'chatgpt.voice']],
  ['Ask about the screen', ['Apps.Shift+Cmd+7', 'gemini.share', 'chatgpt.area']],
  ['Write or edit for me', ['gemini.speak']],
  ['Fix or polish my text', ['command.fix', 'command.polish', 'command.pro', 'command.friendly']],
];

const ONE_BOARD = [ACTIONS, DICTATION, AI]; // Pages drawn as one keyboard, each key marked with what to hold

const SNAP = 'Snap one window';
const ARRANGE = 'Arrange several windows';

const WINDOW_LAYER = 'Control+Option';

// Shortcuts drawn together on one screen. Their frames must not overlap
const WINDOW_MAPS = [
  ['Thirds', ['rect.D', 'rect.F', 'rect.G']],
  ['Fifths', ['rect.1', 'rect.2', 'rect.3', 'rect.4', 'rect.5']],
  ['Quarters', ['rect.U', 'rect.I', 'rect.J', 'rect.K']],
  ['Left two thirds', ['rect.E']],
  ['Centre two thirds', ['rect.R']],
  ['Right two thirds', ['rect.T']],
  ['Left and right halves', ['rect.Left', 'rect.Right']],
  ['Top and bottom halves', ['rect.Up', 'rect.Down']],
  ['Maximise', ['rect.Enter']],
];

// The Windows page. The first two sections are drawn as pictures
const WINDOW_TASKS = [
  [SNAP, WINDOW_MAPS.flatMap(([, ids]) => ids)],
  [ARRANGE, ['layout.equal', 'layout.left', 'layout.right']],
  ['More keys', ['rect.C', 'rect.Delete', 'rect.Minus', 'rect.Equal', 'rect.O', 'rect.L', 'space.previous', 'space.next', 'rect.0']],
];

const PAGE_TASKS = { [DICTATION]: DICTATION_TASKS, [AI]: AI_TASKS, [CAPTURES]: CAPTURE_TASKS, [WINDOWS]: WINDOW_TASKS };

// The only colours on any page, each with one meaning. The names are tone classes in style.css
const CATEGORIES = { ai: 'AI', chat: 'Messages', search: 'Search and capture', code: 'Code', system: 'System and windows' };

const OVERLAY = 'Overlay'; // Layer that shows several modifier sets on one keyboard

// The sets on the overlay. Each key there is marked with what to hold
const OVERLAY_SETS = [
  { layer: 'Hyper', hold: 'Hold Caps Lock', mark: '✦' },
  { layer: 'Shift+Cmd', hold: 'Hold Shift and Command' },
];

const MODE = { RECALL: 'recall', MATCH: 'match', ALIAS: 'alias' };

const FRAME_GRID = { COLUMNS: 24, ROWS: 12 }; // Window frames in bindings.js use this grid

const MODIFIERS = ['Hyper', 'Control', 'Option', 'Shift', 'Cmd'];

// A modifier's badge is always its glyph and its name
const MODIFIER_LABELS = { Hyper: '✦ Hyper', Control: '⌃ Ctrl', Option: '⌥ Opt', Shift: '⇧ Shift', Cmd: '⌘ Cmd' };

// Board keys that light up for each modifier. Others light their left-hand key only, so each is marked once
const HELD_KEYS = { Hyper: 'Caps' };

const SYMBOLS = {
  Shift: '⇧',
  Cmd: '⌘',
  'Right Cmd': 'right ⌘',
  Caps: 'caps lock',
  Option: '⌥',
  'Right Option': 'right ⌥',
  'Right Shift': 'right ⇧',
  Control: '⌃',
  Enter: 'return',
  Delete: 'delete',
  Left: '←',
  Right: '→',
  Up: '↑',
  Down: '↓',
};

// [key, width in key units, legend when it differs from the key]
const KEY_ROWS = [
  [...'`1234567890-='].map((key) => [key, 1]).concat([['Delete', 1.5, 'delete']]),
  [['Tab', 1.5, 'tab'], ...[...'QWERTYUIOP[]\\'].map((key) => [key, 1])],
  [['Caps', 1.75, 'caps lock'], ...[..."ASDFGHJKL;'"].map((key) => [key, 1]), ['Enter', 1.75, 'return']],
  [['Shift', 2.25, '⇧ shift'], ...[...'ZXCVBNM,./'].map((key) => [key, 1]), ['Right Shift', 2.25, '⇧ shift']],
  [
    ['fn', 1],
    ['Control', 1, '⌃ control'],
    ['Option', 1, '⌥ option'],
    ['Cmd', 1.25, '⌘ command'],
    ['Space', 4.5, 'space'],
    ['Right Cmd', 1.25, '⌘ command'],
    ['Right Option', 1.5, '⌥ option'],
    ['Left', 1, '←'],
    ['Up', 1, '↑'],
    ['Down', 1, '↓'],
    ['Right', 1, '→'],
  ],
];

// The legend above each one-board keyboard
const TIPS = {
  [DICTATION]: 'Hold a key to talk. <kbd class="mod">✦ Hyper</kbd> keys are hands-free: press once to start and again to stop.',
  [ACTIONS]: 'Hold <kbd class="mod">✦ Hyper</kbd> (Caps Lock), then press a key. Add <kbd class="mod">⇧ Shift</kbd> for the second action on a key.',
  [AI]: 'Hold <kbd class="mod">✦ Hyper</kbd> (Caps Lock), then press a key. Add <kbd class="mod">⇧ Shift</kbd> for the second action on a key.',
};

// Window arrangements for the ultrawide, each a Raycast Window Layout: [icon, key held with Control + Option, relative width]
const RECIPES = [
  { id: 'layout.equal', panes: [['chrome', 'D', 2], ['cursor', 'F', 2], ['rex', 'G', 2]] },
  { id: 'layout.left', panes: [['cursor', 'E', 4], ['rex', 'G', 2]] },
  { id: 'layout.right', panes: [['chrome', 'D', 2], ['cursor', 'T', 4]] },
];
