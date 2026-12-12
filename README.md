# Grok Quota Display Pro

Manifest V3 Chrome/Brave extension that docks weekly [grok.com](https://grok.com) usage into the left sidebar, directly above the account tile.

Fork of [BExhei’s Grok Quota Display Pro](https://github.com/BExhei/Grok-Quota-Display-Pro) ([Greasy Fork 578827](https://greasyfork.org/scripts/578827-grok-quota-display-pro), v3.2.4), adapted as an unpacked extension. Licensed under [GPL-3.0](LICENSE).

**Trigger warning, This is entirely vibecoded because I got tired of clicking two buttons in order to see my usage limit. This feature should honestly just be a toggle within the standard grok.com website and the fact that they haven't spun up a $30,000 swarm of grokbots to fix this is actually upsetting** 
anyways enjoy and if you think it's bad or something it's open source so just have your agent talk to my agent and get it fixed. Also if you are an actual human reading this please reach out I'm desperate to provide surplus corporate value in the form of an internship.

## Features

- Weekly usage percent and progress bar in the grok.com sidebar
- Click the row to open (or close) grok.com’s native Settings → Usage screen
- Background refresh about every 5 minutes from grok.com’s weekly credits API
- Sidebar-only UI: no floating card, Grok Bot bar, model chips, reset controls, or header chrome

## Install

### Load unpacked (Chrome or Brave)

1. Clone this repository (or download the source).
2. Open `chrome://extensions` (or `brave://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select this repository folder (the one that contains `manifest.json`).
5. Open or refresh [https://grok.com](https://grok.com).

Keep Developer mode on. Chrome 134+ disables unpacked extensions when it is off.

### Optional: Mac helper

After the first Load unpacked, macOS users can update and restart the browser that already has this folder installed:

```sh
git clone https://github.com/MaximFlys/grok-quota-display-pro.git "$HOME/GrokQuotaDisplayPro"
chmod +x "$HOME/GrokQuotaDisplayPro/launch-mac.command"
"$HOME/GrokQuotaDisplayPro/launch-mac.command"
```

If `$HOME/GrokQuotaDisplayPro` already exists, run `git pull` there (or just run `launch-mac.command`, which does a fast-forward pull) instead of cloning again.

`launch-mac.command` pulls the latest commit, then quits and reopens Google Chrome or Brave when this path is already enabled as an unpacked extension. It does not install the extension the first time — use Load unpacked once, then use the helper for later updates.

Modern Chrome ignores `--load-extension` for branded builds, so the helper never passes that flag.

## Usage

With the extension loaded and the grok.com sidebar expanded:

- A **Usage** row appears at the bottom of the left sidebar, above your account name.
- The muted percentage and blue progress bar reflect your weekly credit usage.
- Click the row to open grok.com’s own Usage screen; click again while that screen is open to close it.
- The row is hidden when the sidebar is collapsed to a narrow rail (no account tile to dock against).

## Update

Pull the latest changes in the same folder the browser already loads, then either:

- Reload the extension on `chrome://extensions` / `brave://extensions`, or
- On Mac, run `launch-mac.command` again if that folder is already installed.

Refresh [https://grok.com](https://grok.com) afterward.

## Files

| File | Role |
|------|------|
| `manifest.json` | Chrome MV3 manifest |
| `userscript.js` | Content script / sidebar panel |
| `launch-mac.command` | Optional Mac pull + browser restart helper |
| `LICENSE` | GPL-3.0 |

## Credits

Based on **BExhei**’s [Grok Quota Display Pro](https://github.com/BExhei/Grok-Quota-Display-Pro) userscript ([Greasy Fork 578827](https://greasyfork.org/scripts/578827-grok-quota-display-pro)).

## License

[GPL-3.0](LICENSE)
