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

// Colours for the keys that open apps and tools. The names are tone classes in style.css
const PAGE_TASKS = { [DICTATION]: DICTATION_TASKS, [AI]: AI_TASKS, [CAPTURES]: CAPTURE_TASKS, [WINDOWS]: WINDOW_TASKS };

const CATEGORIES = { ai: 'AI', voice: 'Voice', handsfree: 'Hands-free', search: 'Search and utilities', chat: 'Messages', code: 'Code and capture' };

const OVERLAY = 'Overlay'; // Layer that shows several modifier sets on one keyboard

// The sets on the overlay. Colours are class names in style.css
const OVERLAY_SETS = [
  { layer: 'Hyper', colour: 'green', name: 'Green keys', hold: 'Hold Caps Lock', mark: '✦' },
  { layer: 'Shift+Cmd', colour: 'blue', name: 'Blue keys', hold: 'Hold Shift and Command' },
];

const MODE = { RECALL: 'recall', MATCH: 'match', ALIAS: 'alias' };

const FRAME_GRID = { COLUMNS: 24, ROWS: 12 }; // Window frames in bindings.js use this grid

const MODIFIERS = ['Hyper', 'Control', 'Option', 'Shift', 'Cmd'];

// Board keys that light up for each modifier
const HELD_KEYS = { Hyper: 'Caps', Cmd: ['Cmd', 'Right Cmd'], Option: ['Option', 'Right Option'], Shift: ['Shift', 'Right Shift'] };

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

const TIPS = {
  'Save or edit': '1 2 3 go from a quick edit to CleanShot to Snagit. 4 does it all from one toolbar. Hyper Space copies to paste straight away.',
  'Record, time or scroll': '5 records. 6 counts down, for menus and tooltips. ↓ scrolls down, for long pages.',
  'Search or ask': 'Siri and Lens find similar images. Gemini and ChatGPT answer questions.',
  'Week 1': 'Use only these five until you stop thinking about them. If you reach for the Dock or ⌘Tab, go back and use the key.',
  'Week 2': 'Finding, saving and speaking.',
  'Week 3': 'Arrange windows, then ask Gemini about them.',
  [DICTATION]: '<span class="tone-voice">Hold to talk</span> <span class="tone-handsfree">Hands-free</span> Every app has its own keys. Hands-free keeps listening until you press the key again.',
  'Hold to talk': 'For a sentence or two. Hold the key, talk, then let go.',
  'Hands-free': 'For anything longer. Start it, talk, then press the key again to stop.',
  [ACTIONS]: '<span class="green">✦</span> Hold Caps Lock, then press a key. <span class="green">✦ ⇧</span> Add Shift for the second action on a key.',
  [AI]: '<span class="green">✦</span> Hold Caps Lock <span class="tone-ai">Type or ask</span> <span class="tone-voice">Talk</span> Raycast fixes your words. Gemini sees your screen. Claude writes and thinks.',
  'Fix or polish my text': 'Fix corrects mistakes and keeps your words. Polish rewrites for clarity. Professional and Friendly change the tone.',
  'Write or edit for me': 'Select text, hold fn and say what you want, such as “shorter” or “decline politely”.',
  'Ask about the screen': 'Gemini: Hyper K for an area, add Shift for the window. ChatGPT: Hyper O for an area.',
  'Start a chat': 'Hyper J messages Claude and Hyper I messages Gemini. Add Shift for their apps. Hyper Shift O opens ChatGPT, then press ⌘N.',
  'Start by voice': 'M dictates to Claude. V talks with ChatGPT, which talks back.',
  [WINDOWS]: 'Focus a window, then hold ⌃⌥. D F G are thirds. One row up, E R T are two thirds. Z X V arrange several apps at once.',
  [SNAP]: 'Focus a window, hold ⌃⌥ and press the key shown.',
  [ARRANGE]: 'Press the key under a layout to arrange all its apps at once. Or focus each app in turn and press its key.',
  Chrome: 'Hyper E finds a tab from any app. ⇧⌘A does the same inside Chrome.',
  Vimium: 'Use these outside text fields.',
  Todoist: 'Hyper N adds a task and Hyper S saves the page at once. Add Shift to say the task, or to write a note with the page.',
  'Capture & audio': 'See the Captures page for which key to use.',
  'Web & files': 'Press ⌘ Space, type the alias, then Return.',
  Development: 'Vim keys work in Normal mode. Tap Caps Lock to leave Insert mode.',
};

// Window arrangements for the ultrawide, each a Raycast Window Layout: [icon, key held with Control + Option, relative width]
const RECIPES = [
  { id: 'layout.equal', panes: [['chrome', 'D', 2], ['cursor', 'F', 2], ['rex', 'G', 2]] },
  { id: 'layout.left', panes: [['cursor', 'E', 4], ['rex', 'G', 2]] },
  { id: 'layout.right', panes: [['chrome', 'D', 2], ['cursor', 'T', 4]] },
];
