@echo off
chcp 65001 >nul
setlocal
set "ROOT=%~dp0.."
set "API=https://sharkpark-api-test.onrender.com"
set "VISION=http://localhost:8000"

REM Tauri'nin kullanacagi dahili Vite sunucusu icin 5173 bos olmali.
netstat -ano -p tcp | findstr /R /C:":5173 .*LISTENING" >nul
if not errorlevel 1 (
  echo 5173 portu kullanimda. Acik masaustunu ve onu baslatan terminali kapatip tekrar deneyin.
  goto :hata
)

where npm.cmd >nul 2>nul
if errorlevel 1 (
  echo Node.js ve npm bulunamadi.
  goto :hata
)
where cargo.exe >nul 2>nul
if errorlevel 1 (
  echo Rust ve Cargo bulunamadi.
  goto :hata
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0bulut_kontrol.ps1" -Api "%API%"
set "KONTROL=%errorlevel%"
if "%KONTROL%"=="2" (
  echo Bulut surumu uyarisini kabul edip devam etmek icin bir tusa basin.
  pause >nul
) else if not "%KONTROL%"=="0" (
  goto :hata
)

if not exist "%ROOT%\frontend\node_modules\.bin\vite.cmd" (
  call npm --prefix "%ROOT%\frontend" ci
  if errorlevel 1 goto :hata
)
if not exist "%ROOT%\desktop\node_modules\.bin\tauri.cmd" (
  call npm --prefix "%ROOT%\desktop" ci
  if errorlevel 1 goto :hata
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0masaustu_sunucu.ps1" -Api "%API%" -Vision "%VISION%"
if errorlevel 1 goto :hata

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0bulut_kamera_baslat.ps1" -Api "%API%"
if errorlevel 1 echo Masaustu kamera servisi olmadan aciliyor.

pushd "%ROOT%\desktop"
if errorlevel 1 goto :hata
call npm run tauri dev
set "TAURI_SONUC=%errorlevel%"
popd
if not "%TAURI_SONUC%"=="0" goto :hata
exit /b 0

:hata
echo Masaustu bulut baslaticisi durdu.
pause
exit /b 1
