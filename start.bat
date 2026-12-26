@echo off
cd /d "%~dp0"
start "" http://localhost:8000/index.html
echo Running at http://localhost:8000/index.html  (close this window to stop)
python -m http.server 8000 --bind 127.0.0.1 || py -m http.server 8000 --bind 127.0.0.1
