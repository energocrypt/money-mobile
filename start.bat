@echo off
cd /d "%~dp0"
chcp 65001 >nul
echo Открывайте http://localhost:8000  (Ctrl+C — остановить)
python -m http.server 8000
