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
2. Open shortcuts.html in Chrome and assign each hotkey it lists. The Raycast aliases are in guide/bindings.js.
3. Recreate your own web links and folder shortcuts privately.

Keep the folder layout as it is. `keys` finds the guide through it.

## 3. Hyper key

Make Caps Lock send Control + Option + Command when held and Escape when tapped.

Global shortcuts use Hyper, so plain Control, Option and Command stay free for the app you're in. The exceptions:

| Key | Does |
| --- | --- |
| Command Space | Raycast |
| Control M | Menu bar search |
| Control Option + key | Window layouts (step 4) |
| Shift Command + number or ↓ | Screenshots (step 5) |
| Hold fn | Gemini dictation (step 7) |
| Hold right Command | Claude dictation (step 7) |
| Hold right Option | ChatGPT dictation (step 7) |

Some keys are set in the app itself, not in Raycast:

| App | Key | Action |
| --- | --- | --- |
| Todoist | Hyper N | Quick Add |
| Todoist | Hyper Shift N | Quick Ramble |
| Claude | Hyper J, Hyper Shift M | Message Claude, dictate a new chat |
| ChatGPT | Hyper O, Hyper Y, Hyper Shift V | Ask about an area, dictate hands-free, voice chat |
| 1Password | Hyper 1 | Show Quick Access |
| Gemini | Hyper I, Hyper Shift I, Hyper K, Hyper Shift K and the keys above | Gemini's own shortcuts |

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

6. Add three Window Layouts in Raycast, one for each arrangement, and give each its key (with Control Option):

   | Key | Layout | Apps |
   | --- | --- | --- |
   | Z | Three equal windows | Chrome left third, Grok Build centre third, Rex right third |
   | X | Wide editor, left | Grok Build left two thirds, Rex right third |
   | V | Wide editor, right | Chrome left third, Grok Build right two thirds |

## 5. Screenshots (optional)

- Install CleanShot X, Snagit and Shottr.
- Keys with a CleanShot icon in the guide are set in CleanShot's settings. Gemini's are set in Gemini, ChatGPT's in ChatGPT, and Siri image search is built into macOS. The rest are Raycast commands.
- In System Settings → Keyboard → Keyboard Shortcuts → Screenshots, set Copy picture of selected area to the clipboard to Hyper Space and turn off the rest, so Snagit and CleanShot get Shift Command 3, 4 and 5.
- Move Siri image search to Hyper Shift L, as the timer uses its Shift Command 6.
- `snag` and `shot` keep the original image in Pictures/Shortcut Captures.
- Install the Google Lens extension from the Raycast Store and set its command to Hyper L and its alias to `lens`.

## 6. Todoist

- Check that the `td` CLI is in /opt/homebrew/bin or /usr/local/bin.
- Sign in, then check with `td auth status`.
- Hyper S sends the page URL and any selected text to your Todoist Inbox.
- To test, open a public page, press Hyper Shift S and cancel the preview.

## 7. Dictation and AI

Raycast, Gemini, Claude and ChatGPT can all dictate in any app, and some share keys by default. Give each one its own:

| App | Setting | Key |
| --- | --- | --- |
| Raycast | Dictation | Hyper A |
| Gemini | Hold while speaking keyboard shortcut | Hold fn |
| Gemini | Tap to speak keyboard shortcut | None |
| Claude | Quick write → Dictate | Right Command |
| ChatGPT | Global hold-to-dictate | Right Option |
| ChatGPT | Global tap-to-dictate | Hyper Y |

- In Claude, turn on Dictate anywhere and set the Speak and Type keys to Off, as both use right Option.
- In Claude and ChatGPT, turn off the dictation key for their own chat box. Raycast's Hyper A works there.
- In System Settings → Keyboard, set the 🌐 key to Do Nothing, or macOS also reacts to fn.

Set the other AI keys like this. In Raycast, first move Switch to Claude to Hyper Shift J and Switch to ChatGPT to Hyper Shift O, and clear the key for Switch to Gemini, or the apps will find Hyper J, Hyper O and Hyper I taken.

| App | Setting | Key |
| --- | --- | --- |
| Raycast | Settings → AI → Quick Fix | Hyper Shift E |
| Raycast | Polish (see below) | Hyper Shift D |
| Raycast | Professional (see below) | Hyper Shift R |
| Raycast | Friendly (see below) | Hyper Shift F |
| Gemini | Select from screen | Hyper K |
| Gemini | Share active window | Hyper Shift K |
| ChatGPT | Screenshot selection to new chat | Hyper O |
| Claude | Message Claude from anywhere | Hyper J |
| Claude | Dictate a new chat message | Hyper Shift M |
| Gemini | Mini chat | Hyper I |
| Gemini | Full chat | Hyper Shift I |
| ChatGPT | Voice chat hotkey | Hyper Shift V |

To make Polish, find Improve Writing in Raycast and duplicate it from the Action Panel (Command K). Name the copy Polish, set Output Behavior to Replace Selection, then give it the alias `polish` and its key. Make Professional and Friendly the same way from Change Tone to Professional and Change Tone to Friendly, with the aliases `pro` and `friendly`. Raycast's AI needs a paid plan.

## 8. Permissions

Grant these only when a command asks:

- **Accessibility**: reading selected text, and typing the result
- **Screen recording**: screenshots and sharing a window with Gemini
- **Microphone**: dictation

`mute` toggles the default microphone. Check its state before a call.

## Remove

1. Remove the `commands` folder in Raycast first.
2. Then delete this folder. App settings, permissions and keys set in other apps stay until you change them.

Keep credentials, private Raycast exports and local caches out of Git.

---

Developed by [Amit Agarwal](https://x.com/labnol) for [Digital Inspiration](https://digitalinspiration.com/).
