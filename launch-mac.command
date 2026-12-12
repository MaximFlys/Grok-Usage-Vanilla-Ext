#!/bin/zsh
# Grok Usage Vanilla Ext — optional macOS-only helper: update this checkout
# and restart the browser that already loads it as an unpacked extension.
# Windows/Linux: use `git pull --ff-only` and Reload on the extensions page.
# Chrome 137+ ignores --load-extension. Do not pass that flag.
set -euo pipefail

EXT="$(cd "$(dirname "$0")" && pwd)"
if [[ ! -f "$EXT/manifest.json" ]]; then
  echo "manifest.json is missing in $EXT"
  exit 1
fi

if [[ -d "$EXT/.git" ]]; then
  # Plain git pull — uses whatever credentials git already has configured.
  git -C "$EXT" pull --ff-only
  echo "At $(git -C "$EXT" rev-parse --short HEAD) $(git -C "$EXT" log -1 --format=%s)"
fi

# Print OK, MISSING, or DISABLED to stdout. Diagnostics go to stderr.
check_profile() {
  local prefs="$1"
  python3 - "$EXT" "$prefs" << 'PY'
import json, os, sys
ext = os.path.realpath(sys.argv[1])
prefs_path = sys.argv[2]
if not os.path.exists(prefs_path):
    print("MISSING")
    raise SystemExit(0)
data = json.load(open(prefs_path))
ui = (data.get("extensions") or {}).get("ui") or {}
account_ui = ((data.get("account_values") or {}).get("extensions") or {}).get("ui") or {}
dev_mode = bool(ui.get("developer_mode") or account_ui.get("developer_mode"))
found = None
for info in ((data.get("extensions") or {}).get("settings") or {}).values():
    path = info.get("path") or ""
    try:
        same = os.path.realpath(path) == ext
    except OSError:
        same = path == ext
    if same:
        found = info
        break
if found is None:
    print("MISSING")
    raise SystemExit(0)
reasons = found.get("disable_reasons") or []
if reasons or not dev_mode:
    print("DISABLED")
    print(f"developer_mode={dev_mode} disable_reasons={reasons}", file=sys.stderr)
    raise SystemExit(0)
print("OK")
PY
}

launch_registered() {
  local app_name="$1"
  local prefs="$2"
  local profile_status
  profile_status="$(check_profile "$prefs")"
  if [[ "$profile_status" != "OK" ]]; then
    return 1
  fi
  osascript -e "tell application \"$app_name\" to quit" >/dev/null 2>&1 || true
  local i
  for i in {1..40}; do
    if ! pgrep -x "$app_name" >/dev/null; then
      break
    fi
    sleep 0.25
  done
  if pgrep -x "$app_name" >/dev/null; then
    echo "$app_name did not quit. The new script is on disk and will load the next time $app_name starts."
    exit 1
  fi
  open -a "$app_name" --args --restore-last-session
  echo "Restarted $app_name. It loads $EXT because that path is already installed."
  echo "Refresh https://grok.com. The Usage row is at the bottom of the left sidebar."
  return 0
}

CHROME_PREFS="$HOME/Library/Application Support/Google/Chrome/Default/Secure Preferences"
BRAVE_PREFS="$HOME/Library/Application Support/BraveSoftware/Brave-Browser/Default/Secure Preferences"
CHROME_STATUS="$(check_profile "$CHROME_PREFS")"
BRAVE_STATUS="$(check_profile "$BRAVE_PREFS")"

if [[ "$CHROME_STATUS" == "OK" ]]; then
  launch_registered "Google Chrome" "$CHROME_PREFS"
  exit 0
fi
if [[ "$BRAVE_STATUS" == "OK" ]]; then
  launch_registered "Brave Browser" "$BRAVE_PREFS"
  exit 0
fi

if [[ "$CHROME_STATUS" == "DISABLED" || "$BRAVE_STATUS" == "DISABLED" ]]; then
  echo "The extension is installed from $EXT but it is turned off."
  echo "Turn Developer mode back on at chrome://extensions and enable the extension."
  echo "Chrome 134 and later disables unpacked extensions when Developer mode is off."
  exit 3
fi

echo "This folder is not installed in Google Chrome or Brave."
echo "Chrome 137 and later ignores --load-extension, so the first install is one manual step."
echo "Do not copy the Chrome profile to another --user-data-dir. That signs Chrome out of Google."
echo "Do not edit Secure Preferences by hand. Chrome rejects the file."
echo "1. Open chrome://extensions"
echo "2. Turn Developer mode on and leave it on."
echo "3. Click Load unpacked and choose: $EXT"
echo "4. Run this script again. Later updates only pull and restart."
exit 2
