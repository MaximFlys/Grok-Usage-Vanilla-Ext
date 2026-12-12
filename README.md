# Grok Quota Display Pro (sidebar)

Unpacked Chrome/Brave extension that shows weekly grok.com usage in the left sidebar, above the account tile.

This is an open-source edit of [BExhei’s Grok Quota Display Pro](https://github.com/BExhei/Grok-Quota-Display-Pro) (Greasy Fork 578827, v3.2.4). The original and these changes are GPL-3.0. See `LICENSE`.

## Reinstall the latest version

Do this when asked to install or update the extension on this Mac. The browser loads the files from the checkout path stored in its profile. That path is `$HOME/GrokQuotaDisplayPro`. Do not clone a second copy, and do not move the folder.

If the folder is missing:

```sh
git clone https://github.com/MaximFlys/grok-quota-display-pro.git "$HOME/GrokQuotaDisplayPro"
chmod +x "$HOME/GrokQuotaDisplayPro/launch-mac.command"
```

Then run:

```sh
"$HOME/GrokQuotaDisplayPro/launch-mac.command"
```

The script fast-forwards this checkout (`git pull --ff-only`) and, when the folder is already an enabled unpacked extension, quits that browser and opens it again with the last session. A normal start reads `manifest.json` and `userscript.js` from disk, so the restart is the reload. Opening Chrome from the Dock after that keeps the extension. Refresh https://grok.com. The Usage row is at the bottom of the left sidebar, just above the account name.

The script exits 2 when this path is not installed yet. The first install cannot be done from the command line on current Chrome. Do these steps once, then run the script again:

1. Open `chrome://extensions`.
2. Turn **Developer mode** on and leave it on. Chrome 134 and later disables unpacked extensions when Developer mode is off.
3. Click **Load unpacked** and choose `$HOME/GrokQuotaDisplayPro`.

After that one visit, later requests are only the script. Do not ask for Load unpacked again when the script prints `Restarted`.

### What not to do

Chrome 159 on this Mac rejects the old install tricks. Do not use them.

- Do not pass `--load-extension`. Chrome 137 and later ignores it on branded Chrome, including with `--disable-features=DisableLoadExtensionCommandLineSwitch`. That feature flag is gone.
- Do not start the default profile with `--remote-debugging-port`. Chrome 136 and later refuses it and prints `DevTools remote debugging requires a non-default data directory`. `--disable-features=DevToolsDebuggingRestrictions` is not in Chrome 159, so it does not lift that block.
- Do not copy `~/Library/Application Support/Google/Chrome` to another `--user-data-dir` to get a debug port. Chrome treats the copy as a stolen profile and signs the user out of Google.
- Do not edit `Secure Preferences` or `Preferences` to insert the extension. Chrome checks those files and drops the edit.
- Do not turn Developer mode off.

`launch-mac.command` checks `Default/Secure Preferences` for this folder with an empty `disable_reasons` and Developer mode on. It restarts Google Chrome when that record is there, otherwise Brave. It does not restart a browser that does not have the record.

## What the panel shows

The panel is part of the grok.com sidebar, not a floating card. It shows one Usage card.

- The row shows the word Usage in the same type as the Chats and Bots headers, with a muted percentage beside it. Click it to open grok.com's own Usage screen, the native usage bar. Click again while that screen is open to close it.
- Product id 9 is labeled Grok Bot.
- The card hides when the sidebar is collapsed to a narrow rail.

Usage numbers come from grok.com’s own weekly credits response and refresh in the background about every 5 minutes.

## Changes from upstream 3.2.4

- Docked into the left sidebar, directly above the account tile.
- Weekly Usage only. The separate Grok Bot bar, Current model chips, light-mode button, SuperGrok badge, refresh button, minimize button, reset line, and dropdown arrow are not shown.
- The percentage stays small and muted. The card does not expand. A click opens grok.com's Usage dialog.
- Colors follow grok.com’s dark sidebar.

`manifest.json` loads `userscript.js` on `https://grok.com/*` at document start, in the page’s main world.

## Files

- `manifest.json` — Chrome extension manifest
- `userscript.js` — the panel
- `launch-mac.command` — pull this checkout and restart the browser that already loads it
- `LICENSE` — GPL-3.0
