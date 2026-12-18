// Save each keyboard from the printed guide as a PNG in images/, for the README.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGE_WIDTH = 1054; // A4 landscape less the 9mm print margins, in CSS pixels
const SCALE = 2; // Sharp on Retina screens
const PAGE_HEIGHT = 8000; // Taller than the guide, as clips past the viewport come out misplaced
const POLL_MS = 100;

// Image name: the legend above the keyboard, then the keyboard
const SHOTS = {
  apps: ['#heading .legend', '#board'],
  actions: ['#sheet article:nth-child(1) .legend', '#sheet article:nth-child(1) .board'],
  'hyper-shift': ['#sheet article:nth-child(2) .legend', '#sheet article:nth-child(2) .board'],
  windows: ['#sheet article:nth-child(3) .legend', '#sheet article:nth-child(3) .board'],
  dictation: ['#sheet article:nth-child(4) .legend', '#sheet article:nth-child(4) .board'],
  ai: ['#sheet article:nth-child(5) .legend', '#sheet article:nth-child(5) .board'],
  captures: ['#sheet article:nth-child(6) .legend', '#sheet article:nth-child(6) .board'],
};

// Software rendering, so unchanged keys give byte-identical images
const FLAGS = ['--disable-gpu', '--force-color-profile=srgb', `--window-size=${PAGE_WIDTH},${PAGE_HEIGHT}`, `--force-device-scale-factor=${SCALE}`];
const profile = mkdtempSync(join(tmpdir(), 'keyboard-images-')); // So this works while Chrome is open
const chrome = spawn(CHROME, ['--headless=new', `--user-data-dir=${profile}`, '--remote-debugging-port=0', ...FLAGS, 'about:blank'], { stdio: 'ignore' });

try {
  const portFile = join(profile, 'DevToolsActivePort');
  while (!existsSync(portFile)) {
    if (chrome.exitCode !== null) throw new Error('Chrome quit before it started');
    await sleep(POLL_MS);
  }
  const [port] = readFileSync(portFile, 'utf8').split('\n');
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const ws = new WebSocket(targets.find(({ type }) => type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve) => (ws.onopen = resolve));

  const pending = new Map();
  let onLoad;
  ws.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === 'Page.loadEventFired') onLoad();
    pending.get(message.id)?.(message);
  };
  // Or a crash mid-run would leave the pending calls waiting forever
  ws.onclose = () => {
    for (const settle of pending.values()) settle({ error: { message: 'Chrome closed the connection' } });
  };
  let lastId = 0;
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++lastId;
      pending.set(id, ({ result, error }) => (error ? reject(new Error(`${method}: ${error.message}`)) : resolve(result)));
      ws.send(JSON.stringify({ id, method, params }));
    });
  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
    return result.value;
  };

  await send('Page.enable');
  await send('Emulation.setEmulatedMedia', { media: 'print' });
  const loaded = new Promise((resolve) => (onLoad = resolve));
  await send('Page.navigate', { url: new URL('../shortcuts.html', import.meta.url).href });
  await loaded;

  // The same keyboards the PDF prints, with their icons decoded
  await evaluate(`drawBoard(APPS, 'Hyper'); renderSheet();
    Promise.all([...document.images].map((image) => image.decode()))`);

  for (const [name, [topSelector, bottomSelector]] of Object.entries(SHOTS)) {
    const clip = await evaluate(`(() => {
      const first = document.querySelector('${topSelector}').getBoundingClientRect();
      const last = document.querySelector('${bottomSelector}').getBoundingClientRect();
      const y = Math.floor(first.top); // A fractional offset blurs the image
      return { x: 0, y, width: ${PAGE_WIDTH}, height: Math.ceil(last.bottom) - y, scale: 1 };
    })()`);
    const { data } = await send('Page.captureScreenshot', { format: 'png', clip });
    writeFileSync(new URL(`../images/${name}.png`, import.meta.url), Buffer.from(data, 'base64'));
  }
  ws.close();
} finally {
  if (chrome.kill()) await once(chrome, 'exit'); // Chrome writes to its profile until it exits
  rmSync(profile, { recursive: true, force: true });
}
