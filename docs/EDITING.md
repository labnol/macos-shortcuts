# Change a shortcut

1. Edit **guide/bindings.js**. It's a reference for setting keys by hand, not a Raycast import.
2. Commit. A pre-commit hook rebuilds the PDF and the keyboard pictures in images/. shortcuts.html and cheatsheet.html read bindings.js directly, so they need no rebuild. Turn it on once with `git config core.hooksPath .githooks`, or run `scripts/pdf.sh` yourself. Both need Node 22 or later and Google Chrome.
3. After changing the Objective-C helpers, run `scripts/build.sh`. It compiles them and runs the capture tests.

Each row in bindings.js has these fields:

| Field | Meaning |
| --- | --- |
| i | id (keep it, as stars and practice progress use it) |
| g | group |
| t | title |
| l | short keycap label (optional) |
| k | shortcut. Shortcuts made only of modifier keys are written Hold, Tap or Double-tap, then the key. |
| a | Raycast alias |
| n | note |
| s | where the key is set |
| app, icon | app name, and a 128px PNG in guide/icons, an emoji, or initials |
| c | colour: ai, voice, handsfree, search, chat or code (guide/constants.js), or a window group (guide/style.css) |
| w | window frame: x, y, width, height on a 24 × 12 grid (approximate for O, L and C) |
| d | drawing in guide/sketches.js, for window keys with no fixed place |

---

Developed by [Amit Agarwal](https://x.com/labnol) for [Digital Inspiration](https://digitalinspiration.com/).
