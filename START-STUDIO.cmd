@echo off
cd /d "%~dp0"
echo Linear Algebra Studio v0.4 - local preview
echo Open http://127.0.0.1:8084 in your browser after the server starts.
echo Keep this window open. Press Ctrl+C to stop.
java -jar linear-algebra-studio-preview.jar 8084
pause
