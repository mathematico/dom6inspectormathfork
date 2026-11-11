@echo off
rem Re-pack every .dm in mods\ so the inspector's mod bar offers it.
rem Drop a .dm in mods\, double-click this, then reload Dom6Inspector.html (Ctrl+F5).
setlocal
cd /d "%~dp0"
if exist "%~dp0pack_mods.py" (
    python "%~dp0pack_mods.py"
) else (
    python "%~dp0..\..\scripts\pack_mods.py"
)
echo.
pause
