# Setup

Step 5 is optional.

## 1. Install

```sh
scripts/bootstrap.sh            # preview the apps and print a checklist
scripts/bootstrap.sh --install  # install them and build the helpers
```

- Needs Homebrew and Apple Command Line Tools (`xcode-select --install`).
- Add `--extras` for Ghostty, Zed, Shottr, CleanShot X, Spotify, 1Password, WhatsApp, Claude and ChatGPT.

## 2. Raycast

1. In Settings → Extensions → Script Commands, add the `commands` folder. Add only that folder, and only one copy of it.
2. Open shortcuts.html in Chrome and assign each alias and hotkey it lists.
3. Recreate your own web links and folder shortcuts privately.

Keep the folder layout as it is. `keys` finds the guide through it.

## 3. Hyper key

Make Caps Lock send Control + Option + Command when held and Escape when tapped.

Global shortcuts use Hyper, so plain Control, Option and Command stay free for the app you're in. The exceptions:

| Key | Does |
| --- | --- |
| Command Space | Raycast |
| Double-tap right Command | Raycast dictation |
| Control M | Menu bar search |
| Control Option + key | Window layouts (step 4) |
| Shift Command + number or ↓ | Screenshots (step 5) |
| Hold fn, double-tap Option, Option Shift Space | Gemini |

Some keys are set in the app itself, not in Raycast:

| App | Key | Action |
| --- | --- | --- |
| Todoist | Hyper N | Quick Add |
| Todoist | Hyper Shift N | Quick Ramble |
| Claude | Hyper Shift J | Quick Chat |
| 1Password | Hyper 1 | Show Quick Access |
| Gemini | Hyper K, Hyper Shift K and the keys above | Gemini's own shortcuts |

Install Gmail, Helpdesk, X and YouTube as Chrome apps (Chrome menu → Cast, save and share → Install page as app), so their keys switch to a single window. Configure Vimium in Chrome.

## 4. Window layouts

1. Quit any other window manager.
2. In Raycast Settings → Window Management, apply the **Magnet** preset. It sets halves, quarters, thirds, two thirds, maximise, larger, smaller, centre and restore.
3. Change these keys (all with Control Option):

   | Key | Command |
   | --- | --- |
   | R | Center Two Thirds |
   | 0 | Toggle Grid Overlay |
   | [ | Switch to Previous Space |
   | ] | Switch to Next Space |
   | Delete | Restore (the preset uses forward delete) |
   | none | Maximize Height (clear it) |

4. Set Window Gap and Screen Gap to **Tiny**.
5. With Raycast Pro, add 1–5, O and L: run Create Command, turn on Use preferred gap settings, then assign the key.

   | Control Option | Window | Width | Height | X offset |
   | --- | --- | --- | --- | --- |
   | 1 | Column 1 | 20% | 92% | 0% |
   | 2 | Column 2 | 20% | 92% | 20% |
   | 3 | Column 3 | 20% | 92% | 40% |
   | 4 | Column 4 | 20% | 92% | 60% |
   | 5 | Column 5 | 20% | 92% | 80% |
   | O | Upper right corner | | | |
   | L | Lower right corner | | | |

   Set the position of the columns to top left.

## 5. Screenshots (optional)

- Install CleanShot X, Snagit and Shottr.
- Keys with a CleanShot icon in the guide are set in CleanShot's settings, and Shift Command 2 in Shottr's. Gemini's are set in Gemini, and Siri image search is built into macOS. The rest are Raycast commands.
- `snag` and `shot` keep the original image in Pictures/Shortcut Captures.
- Install the Google Lens extension from the Raycast Store and set its command to Hyper L.

## 6. Todoist

- Check that the `td` CLI is in /opt/homebrew/bin or /usr/local/bin.
- Sign in, then check with `td auth status`.
- Hyper S sends the page URL and any selected text to your Todoist Inbox.
- To test, open a public page, press Hyper Shift S and cancel the preview.

## 7. Permissions

Grant these only when a command asks:

- **Accessibility**: reading selected text
- **Screen recording**: screenshots
- **Microphone**: Raycast dictation

`mute` toggles the default microphone. Check its state before a call.

## Remove

1. Remove the `commands` folder in Raycast first.
2. Then delete this folder. App settings, permissions and keys set in other apps stay until you change them.

Keep credentials, private Raycast exports and local caches out of Git.

---

Developed by [Amit Agarwal](https://x.com/labnol) for [Digital Inspiration](https://digitalinspiration.com/).
