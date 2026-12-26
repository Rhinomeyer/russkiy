#!/bin/bash
# Starts the app at http://localhost:8000 (localhost lets the browser remember mic permission).
cd "$(dirname "$0")"
PORT=8000
URL="http://localhost:$PORT/index.html"
(sleep 1; (command -v xdg-open >/dev/null && xdg-open "$URL") || (command -v open >/dev/null && open "$URL")) &
echo "Running at $URL  (Ctrl+C to stop)"
python3 -m http.server $PORT --bind 127.0.0.1
