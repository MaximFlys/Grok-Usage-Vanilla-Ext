# Grok Usage Vanilla Ext

Manifest V3 extension for Chrome, Brave, and Edge that docks weekly [grok.com](https://grok.com) usage into the left sidebar, directly above the account tile.

Fork of [BExhei’s Grok Quota Display Pro](https://github.com/BExhei/Grok-Quota-Display-Pro) ([Greasy Fork 578827](https://greasyfork.org/scripts/578827-grok-quota-display-pro), v3.2.4), adapted as an unpacked extension. Licensed under [GPL-3.0](LICENSE).

**Trigger warning, This is entirely vibecoded because I got tired of clicking two buttons in order to see my usage limit. This feature should honestly just be a toggle within the standard grok.com website and the fact that they haven't spun up a $30,000 swarm of grokbots to fix this is actually upsetting**
anyways enjoy and if you think it's bad or something it's open source so just have your agent talk to my agent and get it fixed. Also if you are an actual human reading this please reach out I'm desperate to provide surplus corporate value in the form of an internship.

## Features

- Weekly usage percent and progress bar in the grok.com sidebar
- Click the row to open (or close) grok.com’s native Settings → Usage screen
- Background refresh about every 5 minutes from grok.com’s weekly credits API
- Sidebar-only UI: no floating card, Grok Bot bar, model chips, reset controls, or header chrome

## Install

Works on Windows, macOS, and Linux. Use any folder you like; the browser remembers the path you pick in Load unpacked.

### 1. Clone the repo

```sh
git clone https://github.com/MaximFlys/grok-usage-vanilla-ext.git
cd grok-usage-vanilla-ext
```

Optional: clone into a specific directory instead of the default folder name:

```sh
git clone https://github.com/MaximFlys/grok-usage-vanilla-ext.git path/to/grok-usage-vanilla-ext
cd path/to/grok-usage-vanilla-ext
```

### 2. Load unpacked (Chrome / Brave / Edge)

1. Open the extensions page:
   - Chrome: `chrome://extensions`
   - Brave: `brave://extensions`
   - Edge: `edge://extensions`
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select this repository folder (the one that contains `manifest.json`).
4. Open or refresh [https://grok.com](https://grok.com).

Keep Developer mode on. Chrome 134+ disables unpacked extensions when it is off.

This repo is meant for **GitHub Load unpacked** installs. It is not packaged for the Chrome Web Store.

### Optional: Mac helper

`launch-mac.command` is a **macOS-only** convenience script. Windows and Linux users should ignore it and use git + Reload on the extensions page (see [Update](#update)).

After the first Load unpacked on a Mac, you can pull and restart the browser that already loads this folder:

```sh
chmod +x ./launch-mac.command
./launch-mac.command
```

The script runs a plain `git pull --ff-only` in this checkout, then quits and reopens Google Chrome or Brave when this path is already enabled as an unpacked extension. It does not perform the first install — use Load unpacked once, then use the helper for later updates if you want.

Modern branded Chrome ignores `--load-extension`, so the helper never passes that flag.

## Usage

With the extension loaded and the grok.com sidebar expanded:

- A **Usage** row appears at the bottom of the left sidebar, above your account name.
- The muted percentage and blue progress bar reflect your weekly credit usage.
- Click the row to open grok.com’s own Usage screen; click again while that screen is open to close it.
- The row is hidden when the sidebar is collapsed to a narrow rail (no account tile to dock against).

UI selectors and grok.com RPC paths can change without notice; treat this as best-effort.

## Update

In the same folder the browser already loads:

```sh
git pull --ff-only
```

Then either:

- Click **Reload** on the extension card at `chrome://extensions`, `brave://extensions`, or `edge://extensions`, or
- On macOS only, run `./launch-mac.command` again if that folder is already installed.

Refresh [https://grok.com](https://grok.com) afterward.

## Privacy

- Runs only on `https://grok.com/*` as a content script in the page **MAIN** world (`document_start`). It can see same-origin authenticated responses and patches page `fetch` / `WebSocket` for quota data.
- Network calls stay on **grok.com** (weekly credits / usage RPCs, plan/subscription checks, and `/ws/bot/` usage signals). There is **no** third-party analytics or remote update check from the extension path.
- Preference keys may be written to **localStorage** on the grok.com origin (`grokQuotaTheme`, `grokQuotaMin`, `grokQuotaPos`, `grokQuotaCards`). The sidebar UI mostly ignores theme/minimize/drag, but the keys remain from the upstream script.
- No extra host permissions beyond the grok.com content-script match.

## Files

| File | Role |
|------|------|
| `manifest.json` | Chrome MV3 manifest |
| `userscript.js` | Content script / sidebar panel |
| `launch-mac.command` | Optional **macOS-only** pull + browser restart helper |
| `LICENSE` | GPL-3.0 |

## Credits

- Based on **BExhei**’s [Grok Quota Display Pro](https://github.com/BExhei/Grok-Quota-Display-Pro) userscript ([Greasy Fork 578827](https://greasyfork.org/scripts/578827-grok-quota-display-pro)). **Grok Usage Vanilla Ext** is a modified fork (sidebar build); both the original and this fork are GPL-3.0.
- Model-detection helpers include ideas inspired by **lqzone**’s Grok Rate Limit Display.

## License

[GPL-3.0](LICENSE)
