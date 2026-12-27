@echo off
chcp 65001 >nul
setlocal
set "ROOT=%~dp0.."
set "PROXY_API_TARGET=https://sharkpark-api-test.onrender.com"
set "VITE_API_URL=http://localhost:5174"
set "VITE_APP_TARGET=web"

netstat -ano -p tcp | findstr /R /C:":5174 .*LISTENING" >nul
if not errorlevel 1 (
  echo 5174 portu kullanimda. Bu porttaki web sunucusunu kapatip tekrar deneyin.
  goto :hata
)

where npm.cmd >nul 2>nul
if errorlevel 1 (
  echo Node.js ve npm bulunamadi.
  goto :hata
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0bulut_kontrol.ps1" -Api "%PROXY_API_TARGET%"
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

echo Web aciliyor: http://localhost:5174
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0bulut_kamera_baslat.ps1" -Api "%PROXY_API_TARGET%"
if errorlevel 1 echo Web kamera servisi olmadan aciliyor.
call npm --prefix "%ROOT%\frontend" run dev -- --host localhost --port 5174 --strictPort --open
if errorlevel 1 goto :hata
exit /b 0

:hata
echo Web bulut baslaticisi durdu.
pause
exit /b 1
