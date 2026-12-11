#!/bin/zsh
# Quit Brave or Chrome and reopen it with this extension loaded.
set -euo pipefail

EXT="$(cd "$(dirname "$0")" && pwd)"
if [[ ! -f "$EXT/manifest.json" ]]; then
  echo "manifest.json is missing in $EXT"
  exit 1
fi

launch_with_extension() {
  local app_name="$1"
  local bin="$2"
  if [[ ! -x "$bin" ]]; then
    return 1
  fi
  osascript -e "tell application \"$app_name\" to quit" >/dev/null 2>&1 || true
  sleep 1
  "$bin" --load-extension="$EXT" --restore-last-session >/dev/null 2>&1 &
  echo "Opened $app_name with $EXT"
  echo "Refresh https://grok.com if the usage card is still the old one."
  return 0
}

if launch_with_extension "Brave Browser" "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"; then
  exit 0
fi
if launch_with_extension "Google Chrome" "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; then
  exit 0
fi

echo "Brave and Google Chrome were not found in /Applications."
exit 1
