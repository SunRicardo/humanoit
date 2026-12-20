#!/bin/bash
set -uo pipefail

cd "$(dirname "$0")"
URL="http://localhost:5848/editor"
LOG_FILE="${TMPDIR:-/tmp}/humanoit-dev-start.log"

is_humanoit_running() {
  curl -fsS --max-time 2 "$URL" 2>/dev/null | grep -qi "Humanoit Editor"
}

open_editor() {
  if open -a "Google Chrome" "$URL" >/dev/null 2>&1; then
    return
  fi
  if open -a "Microsoft Edge" "$URL" >/dev/null 2>&1; then
    return
  fi
  open "$URL"
}

COMPANION_LABEL="com.humanoit.companion-autostart"
COMPANION_PLIST="$HOME/Library/LaunchAgents/$COMPANION_LABEL.plist"
COMPANION_LOG="$HOME/Library/Logs/Humanoit/Companion-autostart.log"

start_companion() {
  local uid target attempt
  uid="$(/usr/bin/id -u)"
  target="gui/$uid/$COMPANION_LABEL"

  if [ ! -f "$COMPANION_PLIST" ]; then
    echo "Companion startup configuration is missing: $COMPANION_PLIST"
    return 1
  fi

  if ! /bin/launchctl print "$target" >/dev/null 2>&1; then
    if ! /bin/launchctl bootstrap "gui/$uid" "$COMPANION_PLIST"; then
      echo "Could not load the Companion startup configuration."
      return 1
    fi
  fi

  if ! /bin/launchctl kickstart "$target"; then
    echo "Could not start Humanoit Companion. Check: $COMPANION_LOG"
    return 1
  fi

  attempt=0
  while [ "$attempt" -lt 60 ]; do
    if /usr/bin/nc -z -w 1 127.0.0.1 5868 >/dev/null 2>&1; then
      echo "Humanoit Companion is ready at 127.0.0.1:5868."
      return 0
    fi
    sleep 1
    attempt=$((attempt + 1))
  done

  echo "Companion did not become ready yet. Check: $COMPANION_LOG"
  return 1
}

open_project() {
  start_companion || true
  open_editor
}

pause_before_close() {
  printf "\nPress Enter to close this window. "
  read -r _
}

if is_humanoit_running; then
  open_project
  exit 0
fi

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 22.12 or newer is required. Install Node.js, then double-click this file again."
  pause_before_close
  exit 1
fi

node -e 'const [major, minor] = process.versions.node.split(".").map(Number); process.exit(major < 22 || (major === 22 && minor < 12) ? 1 : 0)'
if [ "$?" -ne 0 ]; then
  echo "This project needs Node.js 22.12 or newer."
  pause_before_close
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "Installing project dependencies. This only happens the first time."
  npm ci
  if [ "$?" -ne 0 ]; then
    echo "Dependency installation failed."
    pause_before_close
    exit 1
  fi
fi

echo "Starting Humanoit. Keep this Terminal window open."
node scripts/start-editor.mjs >"$LOG_FILE" 2>&1 &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true' INT TERM

attempt=0
while [ "$attempt" -lt 120 ]; do
  if is_humanoit_running; then
    open_project
    echo "Humanoit is open in your browser. The editor and Companion close one minute after the frontend connection ends. Press Ctrl+C here to stop the local server."
    wait "$server_pid"
    exit $?
  fi
  if ! kill -0 "$server_pid" 2>/dev/null; then
    break
  fi
  sleep 1
  attempt=$((attempt + 1))
done

if kill -0 "$server_pid" 2>/dev/null; then
  kill "$server_pid" 2>/dev/null || true
  wait "$server_pid" 2>/dev/null || true
fi

echo "Humanoit did not start. Details:"
cat "$LOG_FILE"
pause_before_close
exit 1
