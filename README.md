# Grok Quota Display Pro (sidebar)

Unpacked Chrome/Brave extension that shows weekly grok.com usage in the left sidebar, above the account tile.

This is an open-source edit of [BExhei’s Grok Quota Display Pro](https://github.com/BExhei/Grok-Quota-Display-Pro) (Greasy Fork 578827, v3.2.4). The original and these changes are GPL-3.0. See `LICENSE`.

## Mac setup for Grok Build

Clone this repo and launch the browser with it. Do that yourself. The folder must stay where it is cloned, because the browser loads the extension from that path.

```sh
git clone https://github.com/MaximFlys/grok-quota-display-pro.git "$HOME/GrokQuotaDisplayPro"
chmod +x "$HOME/GrokQuotaDisplayPro/launch-mac.command"
"$HOME/GrokQuotaDisplayPro/launch-mac.command"
```

If `$HOME/GrokQuotaDisplayPro` already exists, run `git pull` inside it instead of cloning again, then run `launch-mac.command`.

The script quits Brave if it is installed, otherwise Google Chrome, and reopens it with this folder loaded. Then refresh https://grok.com. The usage card sits at the bottom of the left sidebar, just above the account name.

Opening Brave or Chrome later from the Dock does not include the extension. Run `launch-mac.command` again when the card is missing.

## What the panel shows

The panel is part of the grok.com sidebar, not a floating card. It shows one Usage card.

- Collapsed: the word Usage and a muted percentage beside it. Click that row to expand.
- Expanded: a large white used percentage, the weekly bar, and the product split (Chat, Grok Build, Grok Bot, and any other product with usage).
- Product id 9 is labeled Grok Bot.
- The card hides when the sidebar is collapsed to a narrow rail.

Usage numbers come from grok.com’s own weekly credits response and refresh in the background about every 5 minutes.

## Changes from upstream 3.2.4

- Docked into the left sidebar, directly above the account tile.
- Weekly Usage only. The separate Grok Bot bar, Current model chips, light-mode button, SuperGrok badge, refresh button, minimize button, reset line, and dropdown arrow are not shown.
- Collapsed percentage stays small and muted. The large white percentage appears only when the card is expanded.
- Colors follow grok.com’s dark sidebar.

`manifest.json` loads `userscript.js` on `https://grok.com/*` at document start, in the page’s main world.

## Files

- `manifest.json` — Chrome extension manifest
- `userscript.js` — the panel
- `launch-mac.command` — quit and relaunch Brave or Chrome with this folder loaded
- `LICENSE` — GPL-3.0

## Update an existing install

Pull this repo in the same folder the browser is already loading, then quit and run `launch-mac.command` again so the browser reads the new script. Refresh grok.com after that.
