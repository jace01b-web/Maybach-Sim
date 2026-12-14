#!/usr/bin/env sh
# Starts a local web server for Chauffeur and opens the browser.
cd "$(dirname "$0")"
URL="http://localhost:8000"
( sleep 1; (command -v xdg-open >/dev/null && xdg-open "$URL") || (command -v open >/dev/null && open "$URL") ) >/dev/null 2>&1 &
if command -v python3 >/dev/null; then exec python3 -m http.server 8000
elif command -v python >/dev/null; then exec python -m http.server 8000
elif command -v npx >/dev/null; then exec npx --yes http-server -p 8000 -c-1
else echo "Install Python 3 or Node.js to run the local server."; fi
