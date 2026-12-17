@echo off
setlocal
title LN-IA - Apercu GitHub Pages
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\visualiser-pages.ps1" %*
if errorlevel 1 (
  echo.
  echo Le lancement a echoue. Consultez le message ci-dessus.
  pause
  exit /b 1
)
endlocal
